import { createClient } from "@/lib/supabase/server";
import { model } from "@/lib/ai/gemini";
import { buildTutorSystemPrompt } from "@/lib/ai/prompts";
import { AIChatSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = AIChatSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const { course_id, message, conversation_id } = parsed.data;

  // Fetch course context
  const { data: course } = await supabase
    .from("courses")
    .select("title")
    .eq("id", course_id)
    .single();

  const { data: modules } = await supabase
    .from("modules")
    .select("title, description")
    .eq("course_id", course_id)
    .order("sort_order");

  const systemPrompt = buildTutorSystemPrompt({
    title: course?.title ?? "Unknown Course",
    modules: (modules ?? []).map((m) => ({ name: m.title, summary: m.description ?? "" })),
  });

  // Get or create conversation
  let convId = conversation_id;
  if (!convId) {
    const { data: conv } = await supabase
      .from("ai_conversations")
      .insert({ user_id: user.id, course_id, messages: [] })
      .select("id")
      .single();
    convId = conv?.id;
  }

  // Fetch conversation history
  const { data: conv } = await supabase
    .from("ai_conversations")
    .select("messages")
    .eq("id", convId)
    .single();

  const history = (conv?.messages ?? []) as { role: string; parts: string }[];

  // Stream response via SSE
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const chat = model.startChat({
          history: [
            { role: "user", parts: [{ text: "System: " + systemPrompt }] },
            { role: "model", parts: [{ text: "Understood. I'm ready to help as the Vanguard AI Tutor." }] },
            ...history.map((m) => ({
              role: m.role as "user" | "model",
              parts: [{ text: m.parts }],
            })),
          ],
        });

        const result = await chat.sendMessageStream(message);
        let fullResponse = "";

        for await (const chunk of result.stream) {
          const text = chunk.text();
          fullResponse += text;
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ chunk: text })}\n\n`)
          );
        }

        // Save conversation
        const updatedMessages = [
          ...history,
          { role: "user", parts: message },
          { role: "model", parts: fullResponse },
        ];

        await supabase
          .from("ai_conversations")
          .update({ messages: updatedMessages, updated_at: new Date().toISOString() })
          .eq("id", convId);

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ done: true, conversation_id: convId })}\n\n`)
        );
        controller.close();
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : "AI service unavailable";
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: errorMsg })}\n\n`)
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
