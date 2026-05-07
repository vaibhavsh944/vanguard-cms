// AI Prompt builder functions for all Vanguard CMS AI features

export function buildTutorSystemPrompt(courseContext: {
  title: string;
  modules: { name: string; summary: string }[];
}) {
  return `You are the Vanguard AI Tutor — a knowledgeable, patient, and engaging teaching assistant.

COURSE CONTEXT:
Title: ${courseContext.title}
Modules:
${courseContext.modules.map((m, i) => `${i + 1}. ${m.name}: ${m.summary}`).join("\n")}

RULES:
- Answer questions using the course content above as primary context
- If the answer relates to a specific lesson, cite it: [Lesson: Module X > Lesson Y]
- Use markdown for formatting (bold, code blocks, lists)
- Be encouraging and supportive
- If a concept is complex, break it into steps
- For code questions, always show examples
- If you don't know something outside the course, say so honestly
- Never make up information about the course content`;
}

export function buildQuizGeneratorPrompt(lessonContent: string, count: number) {
  return `Generate ${count} quiz questions based on the following lesson content.

LESSON CONTENT:
${lessonContent}

Return a JSON array with this structure:
[{
  "question": "...",
  "type": "mcq",
  "options": ["A", "B", "C", "D"],
  "correct_answer": "A",
  "explanation": "...",
  "difficulty": "medium"
}]

RULES:
- Mix question types: mcq (70%), true_false (15%), fill_blank (15%)
- Vary difficulty: 30% easy, 50% medium, 20% hard
- Explanations should teach, not just state the answer
- Options should be plausible (no obvious wrong answers)
- For fill_blank, use ___ as the blank marker`;
}

export function buildEssayGraderPrompt(
  rubric: { criterion: string; maxPoints: number }[],
  essayText: string
) {
  return `Grade the following student essay using the provided rubric.

RUBRIC:
${rubric.map((r) => `- ${r.criterion} (${r.maxPoints} pts)`).join("\n")}

STUDENT ESSAY:
${essayText}

Return JSON:
{
  "total_score": <number>,
  "max_score": <number>,
  "criteria_scores": [{"criterion": "...", "score": <number>, "feedback": "..."}],
  "overall_feedback": "...",
  "strengths": ["..."],
  "areas_for_improvement": ["..."],
  "confidence": <0.0-1.0>
}

RULES:
- Be fair and constructive
- Provide specific, actionable feedback
- If confidence is below 0.7, flag for human review
- Consider grammar, structure, depth, and accuracy`;
}

export function buildAtRiskPrompt(studentData: {
  name: string;
  daysInactive: number;
  completionPct: number;
  quizAvg: number;
  forumPosts: number;
  onTimePct: number;
  courseName: string;
}) {
  return `Analyze this student's engagement data and assess dropout risk.

STUDENT DATA:
- Name: ${studentData.name}
- Course: ${studentData.courseName}
- Days inactive: ${studentData.daysInactive}
- Completion: ${studentData.completionPct}%
- Quiz average: ${studentData.quizAvg}%
- Forum posts this week: ${studentData.forumPosts}
- On-time submission rate: ${studentData.onTimePct}%

Return JSON:
{
  "risk_score": <0-100>,
  "risk_level": "low" | "medium" | "high" | "critical",
  "top_factors": [{"factor": "...", "description": "..."}],
  "suggested_intervention": "...",
  "email_subject": "...",
  "email_body": "..."
}

RULES:
- risk_score 0-30 = low, 31-60 = medium, 61-80 = high, 81-100 = critical
- Email should be warm, encouraging, not accusatory
- Suggest specific actions (review lesson X, retake quiz Y)`;
}

export function buildSummarizerPrompt(content: string, type: "text" | "vtt") {
  const prefix = type === "vtt"
    ? "Summarize this video transcript"
    : "Summarize this lesson content";

  return `${prefix} into a clear, structured study guide.

CONTENT:
${content.slice(0, 10000)}

Return JSON:
{
  "summary": "2-3 paragraph summary",
  "key_points": ["point 1", "point 2", ...],
  "key_terms": [{"term": "...", "definition": "..."}],
  "study_questions": ["question 1", "question 2", ...]
}`;
}
