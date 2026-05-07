import { z } from "zod";

// ─── Course Schemas ─── 
const CreateCourseSchemaBase = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200).transform((v) => v.trim()),
  description: z.string().max(2000).optional(),
  pricing_type: z.enum(["free", "one_time", "subscription", "bundle"]).default("free"),
  price: z.number().min(0).default(0),
  category_id: z.string().uuid().optional(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  language: z.string().default("en"),
  thumbnail_url: z.string().url().optional(),
});

export const CreateCourseSchema = CreateCourseSchemaBase.refine(
  (data) => data.pricing_type === "free" || data.price > 0,
  { message: "Price must be > 0 for paid courses", path: ["price"] }
);

export const UpdateCourseSchema = CreateCourseSchemaBase.partial();

// ─── Module Schemas ───
export const CreateModuleSchema = z.object({
  course_id: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  sort_order: z.number().int().min(0).default(0),
});

// ─── Lesson Schemas ───
export const CreateLessonSchema = z.object({
  module_id: z.string().uuid(),
  title: z.string().min(1).max(200),
  type: z.enum(["video", "text", "code", "quiz", "assignment", "pdf", "scorm", "embed", "interactive"]),
  content_text: z.string().optional(),
  content_url: z.string().url().optional(),
  duration_minutes: z.number().int().min(0).optional(),
  sort_order: z.number().int().min(0).default(0),
  is_mandatory: z.boolean().default(true),
  is_preview: z.boolean().default(false),
});

// ─── Quiz Schemas ───
export const CreateQuizSchema = z.object({
  lesson_id: z.string().uuid(),
  title: z.string().min(1).max(200),
  time_limit_minutes: z.number().int().min(1).max(480).optional(),
  max_attempts: z.number().int().min(1).max(100).default(3),
  passing_score_pct: z.number().min(0).max(100).default(70),
  shuffle_questions: z.boolean().default(false),
  show_answers_after: z.boolean().default(true),
});

// ─── Assignment Schemas ───
export const CreateAssignmentSchema = z.object({
  lesson_id: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(5000),
  due_date: z.string().datetime().optional(),
  max_score: z.number().min(1).default(100),
  submission_types: z.array(z.enum(["file", "text", "url"])).min(1),
  allow_late: z.boolean().default(false),
  grace_period_hours: z.number().min(0).default(0),
  late_penalty_pct_per_day: z.number().min(0).max(100).default(10),
});

// ─── Enrollment ───
export const EnrollSchema = z.object({
  course_id: z.string().uuid(),
  coupon_code: z.string().optional(),
});

// ─── AI Chat ───
export const AIChatSchema = z.object({
  course_id: z.string().uuid(),
  message: z.string().min(1).max(4000),
  conversation_id: z.string().uuid().optional(),
});

// ─── Search ───
export const SearchSchema = z.object({
  query: z.string().min(1).max(500),
  type: z.enum(["courses", "lessons", "semantic"]).default("courses"),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});
