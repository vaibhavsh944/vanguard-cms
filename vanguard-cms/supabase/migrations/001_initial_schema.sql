-- Vanguard CMS — Core Schema Migration
-- Supabase PostgreSQL with RLS

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ═══ TENANTS ═══
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
  logo_url TEXT, domain TEXT,
  settings JSONB DEFAULT '{}',
  tier TEXT DEFAULT 'free' CHECK (tier IN ('free','starter','growth','enterprise')),
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ USERS (extends Supabase auth.users) ═══
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  tenant_id UUID REFERENCES tenants(id), email TEXT NOT NULL,
  name TEXT NOT NULL, avatar_url TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student','instructor','admin','super_admin')),
  bio TEXT, phone TEXT, timezone TEXT DEFAULT 'UTC',
  interests TEXT[] DEFAULT '{}', is_verified BOOLEAN DEFAULT false,
  last_login_at TIMESTAMPTZ, settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ CATEGORIES ═══
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id), name TEXT NOT NULL,
  slug TEXT NOT NULL, icon TEXT, sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ COURSES ═══
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id), instructor_id UUID REFERENCES users(id),
  category_id UUID REFERENCES categories(id),
  title TEXT NOT NULL, description TEXT, thumbnail_url TEXT,
  pricing_type TEXT DEFAULT 'free' CHECK (pricing_type IN ('free','one_time','subscription','bundle')),
  price NUMERIC(10,2) DEFAULT 0, currency TEXT DEFAULT 'USD',
  difficulty TEXT DEFAULT 'beginner' CHECK (difficulty IN ('beginner','intermediate','advanced')),
  language TEXT DEFAULT 'en', status TEXT DEFAULT 'draft' CHECK (status IN ('draft','review','published','archived')),
  is_published BOOLEAN DEFAULT false, passing_grade NUMERIC(5,2) DEFAULT 70,
  max_students INT, enrollment_start TIMESTAMPTZ, enrollment_end TIMESTAMPTZ,
  tags TEXT[] DEFAULT '{}', prerequisites UUID[] DEFAULT '{}',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ MODULES ═══
CREATE TABLE modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL, description TEXT,
  sort_order INT DEFAULT 0, is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ LESSONS ═══
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL, type TEXT NOT NULL CHECK (type IN ('video','text','code','quiz','assignment','pdf','scorm','embed','interactive')),
  content_text TEXT, content_url TEXT,
  duration_minutes INT DEFAULT 0, sort_order INT DEFAULT 0,
  is_mandatory BOOLEAN DEFAULT true, is_preview BOOLEAN DEFAULT false, is_published BOOLEAN DEFAULT true,
  scorm_version TEXT, scorm_entry_point TEXT, scorm_package_url TEXT,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ ENROLLMENTS ═══
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  status TEXT DEFAULT 'active' CHECK (status IN ('active','completed','dropped','waitlisted')),
  enrolled_at TIMESTAMPTZ DEFAULT now(), completed_at TIMESTAMPTZ,
  UNIQUE(user_id, course_id)
);

-- ═══ PROGRESS ═══
CREATE TABLE lesson_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), lesson_id UUID REFERENCES lessons(id),
  is_completed BOOLEAN DEFAULT false, watch_percentage NUMERIC(5,2) DEFAULT 0,
  last_position_seconds INT DEFAULT 0,
  completed_at TIMESTAMPTZ, updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, lesson_id)
);

CREATE TABLE course_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  percent_complete NUMERIC(5,2) DEFAULT 0, current_lesson_id UUID REFERENCES lessons(id),
  last_accessed_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- ═══ QUIZZES ═══
CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL, time_limit_minutes INT,
  max_attempts INT DEFAULT 3, passing_score_pct NUMERIC(5,2) DEFAULT 70,
  shuffle_questions BOOLEAN DEFAULT false, show_answers_after BOOLEAN DEFAULT true,
  proctoring_enabled BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('mcq','true_false','fill_blank','essay','code','matching','ordering','hotspot')),
  question_text TEXT NOT NULL, options JSONB, correct_answer TEXT,
  explanation TEXT, points NUMERIC(5,2) DEFAULT 1, difficulty TEXT DEFAULT 'medium',
  sort_order INT DEFAULT 0
);

CREATE TABLE quiz_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), quiz_id UUID REFERENCES quizzes(id),
  answers JSONB DEFAULT '{}', score_pct NUMERIC(5,2),
  status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress','submitted','graded','flagged')),
  tab_switches INT DEFAULT 0, proctoring_data JSONB DEFAULT '{}',
  started_at TIMESTAMPTZ DEFAULT now(), submitted_at TIMESTAMPTZ
);

-- ═══ ASSIGNMENTS ═══
CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL, description TEXT, rubric JSONB DEFAULT '[]',
  due_date TIMESTAMPTZ, max_score NUMERIC(5,2) DEFAULT 100,
  submission_types TEXT[] DEFAULT '{file}',
  allow_late BOOLEAN DEFAULT false, grace_period_hours INT DEFAULT 0,
  late_penalty_pct_per_day NUMERIC(5,2) DEFAULT 10,
  peer_review_enabled BOOLEAN DEFAULT false, ai_grading_enabled BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID REFERENCES assignments(id), user_id UUID REFERENCES users(id),
  content_text TEXT, file_url TEXT, link_url TEXT,
  score NUMERIC(5,2), feedback TEXT,
  ai_score NUMERIC(5,2), ai_feedback TEXT, ai_confidence NUMERIC(3,2),
  plagiarism_pct NUMERIC(5,2), is_late BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted','grading','graded','returned')),
  submitted_at TIMESTAMPTZ DEFAULT now(), graded_at TIMESTAMPTZ
);

-- ═══ GRADES ═══
CREATE TABLE grades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  assessment_type TEXT NOT NULL, assessment_id UUID NOT NULL,
  score NUMERIC(5,2), max_score NUMERIC(5,2), weight NUMERIC(5,2) DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ AI ═══
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  messages JSONB DEFAULT '[]', token_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE at_risk_flags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  risk_score INT, risk_level TEXT, top_factors JSONB DEFAULT '[]',
  intervention_sent BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(), updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE lesson_summaries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id UUID REFERENCES lessons(id) UNIQUE,
  summary TEXT, key_points JSONB, key_terms JSONB,
  generated_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ GAMIFICATION ═══
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id),
  name TEXT NOT NULL, description TEXT, icon TEXT, criteria JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), badge_id UUID REFERENCES badges(id),
  earned_at TIMESTAMPTZ DEFAULT now(), UNIQUE(user_id, badge_id)
);

CREATE TABLE points_ledger (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), points INT NOT NULL,
  reason TEXT, resource_type TEXT, resource_id UUID,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE leaderboard (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id), user_id UUID REFERENCES users(id),
  period TEXT NOT NULL, total_points INT DEFAULT 0,
  rank INT, updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) UNIQUE,
  current_streak INT DEFAULT 0, longest_streak INT DEFAULT 0,
  last_activity_date DATE, freeze_tokens INT DEFAULT 0
);

-- ═══ COMMUNICATION ═══
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), event TEXT NOT NULL,
  title TEXT, body TEXT, link TEXT,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID REFERENCES users(id), recipient_id UUID REFERENCES users(id),
  content TEXT NOT NULL, is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE forum_threads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id), user_id UUID REFERENCES users(id),
  title TEXT NOT NULL, body TEXT, is_pinned BOOLEAN DEFAULT false,
  vote_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE forum_replies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  thread_id UUID REFERENCES forum_threads(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  body TEXT NOT NULL, is_best_answer BOOLEAN DEFAULT false,
  vote_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ PAYMENTS ═══
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  amount NUMERIC(10,2), currency TEXT DEFAULT 'USD',
  provider TEXT CHECK (provider IN ('stripe','razorpay')),
  provider_payment_id TEXT, status TEXT DEFAULT 'pending',
  invoice_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id),
  code TEXT NOT NULL, discount_type TEXT CHECK (discount_type IN ('percentage','fixed')),
  discount_value NUMERIC(10,2), max_uses INT,
  uses_count INT DEFAULT 0, valid_from TIMESTAMPTZ, valid_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ CERTIFICATES ═══
CREATE TABLE certificates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id), course_id UUID REFERENCES courses(id),
  verification_code TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'),
  certificate_url TEXT, issued_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, course_id)
);

-- ═══ LIVE SESSIONS ═══
CREATE TABLE live_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id), instructor_id UUID REFERENCES users(id),
  title TEXT NOT NULL, scheduled_at TIMESTAMPTZ, duration_minutes INT,
  provider TEXT DEFAULT 'zoom', meeting_id TEXT, join_url TEXT,
  recording_url TEXT, status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ STUDY GROUPS ═══
CREATE TABLE study_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id),
  name TEXT NOT NULL, max_members INT DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE group_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID REFERENCES study_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  role TEXT DEFAULT 'member', joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(group_id, user_id)
);

CREATE TABLE group_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID REFERENCES study_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL, file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ ACTIVITY & AUDIT ═══
CREATE TABLE activity_feed (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id), user_id UUID REFERENCES users(id),
  event TEXT NOT NULL, data JSONB DEFAULT '{}',
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id), user_id UUID REFERENCES users(id),
  action TEXT NOT NULL, resource_type TEXT, resource_id UUID,
  old_data JSONB, new_data JSONB, ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ═══ INDEXES ═══
CREATE INDEX idx_users_tenant_email ON users(tenant_id, email);
CREATE INDEX idx_courses_tenant_status ON courses(tenant_id, status);
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_lessons_module ON lessons(module_id, sort_order);
CREATE INDEX idx_modules_course ON modules(course_id, sort_order);
CREATE INDEX idx_enrollments_user ON enrollments(user_id, status);
CREATE INDEX idx_enrollments_course ON enrollments(course_id, status);
CREATE INDEX idx_lesson_progress_user ON lesson_progress(user_id, lesson_id);
CREATE INDEX idx_course_progress_user ON course_progress(user_id, course_id);
CREATE INDEX idx_quiz_attempts_user ON quiz_attempts(user_id, quiz_id);
CREATE INDEX idx_submissions_assignment ON submissions(assignment_id, status);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_messages_recipient ON messages(recipient_id, is_read);
CREATE INDEX idx_forum_threads_course ON forum_threads(course_id, created_at DESC);
CREATE INDEX idx_payments_user ON payments(user_id, created_at DESC);
CREATE INDEX idx_audit_logs_tenant ON audit_logs(tenant_id, created_at DESC);
CREATE INDEX idx_ai_conversations_user ON ai_conversations(user_id, course_id);
CREATE INDEX idx_at_risk_flags_course ON at_risk_flags(course_id, risk_level);
CREATE INDEX idx_points_ledger_user ON points_ledger(user_id, created_at DESC);
CREATE INDEX idx_leaderboard_tenant ON leaderboard(tenant_id, period, total_points DESC);
CREATE INDEX idx_activity_feed_user ON activity_feed(user_id, created_at DESC);

-- ═══ RLS POLICIES ═══
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Users: read own profile
CREATE POLICY "users_read_own" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_update_own" ON users FOR UPDATE USING (auth.uid() = id);

-- Courses: published readable by all authenticated
CREATE POLICY "courses_read_published" ON courses FOR SELECT USING (is_published = true);
CREATE POLICY "courses_manage_own" ON courses FOR ALL USING (auth.uid() = instructor_id);

-- Enrollments: own only
CREATE POLICY "enrollments_own" ON enrollments FOR ALL USING (auth.uid() = user_id);

-- Progress: own only
CREATE POLICY "progress_own" ON lesson_progress FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "course_progress_own" ON course_progress FOR ALL USING (auth.uid() = user_id);

-- Notifications: own only
CREATE POLICY "notifications_own" ON notifications FOR ALL USING (auth.uid() = user_id);

-- Messages: sender or recipient
CREATE POLICY "messages_own" ON messages FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = recipient_id);
CREATE POLICY "messages_send" ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- AI conversations: own only
CREATE POLICY "ai_conv_own" ON ai_conversations FOR ALL USING (auth.uid() = user_id);

-- Certificates: own only
CREATE POLICY "certs_own" ON certificates FOR SELECT USING (auth.uid() = user_id);
