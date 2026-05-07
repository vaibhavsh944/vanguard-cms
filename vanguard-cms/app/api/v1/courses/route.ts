import { createClient } from "@/lib/supabase/server";
import { CreateCourseSchema, UpdateCourseSchema } from "@/lib/schemas";

export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "20"), 100);
  const category = searchParams.get("category");
  const status = searchParams.get("status") ?? "published";

  let query = supabase
    .from("courses")
    .select("id, title, description, thumbnail_url, price, pricing_type, difficulty, language, status, created_at, instructor_id", { count: "exact" })
    .eq("status", status)
    .range((page - 1) * limit, page * limit - 1)
    .order("created_at", { ascending: false });

  if (category) query = query.eq("category_id", category);

  const { data, error, count } = await query;

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ data, page, limit, total: count });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = CreateCourseSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const { data, error } = await supabase
    .from("courses")
    .insert({ ...parsed.data, instructor_id: user.id, status: "draft" })
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data, { status: 201 });
}
