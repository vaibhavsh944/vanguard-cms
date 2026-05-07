# VANGUARD CMS — Complete Product Requirements Document
**Version:** 2.0.0  
**Status:** Final — Master Reference  
**Stack:** Next.js · Supabase (PostgreSQL) · Vercel · Gemini API · TypeScript · Tailwind CSS · GSAP · OGL (WebGL)  
**Theme:** Luxury Dark-Mode Learning Management System  
**Last Updated:** 2025  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Vision, Goals & Design Principles](#2-vision-goals--design-principles)
3. [User Personas & Roles](#3-user-personas--roles)
4. [Design System](#4-design-system)
5. [Component Library](#5-component-library)
6. [Page-by-Page Blueprint](#6-page-by-page-blueprint)
7. [Animation System](#7-animation-system)
8. [Feature Specifications — All 18 Categories](#8-feature-specifications)
9. [Database Schema — Complete](#9-database-schema)
10. [API Endpoints — Complete](#10-api-endpoints)
11. [AI Integration (Gemini API)](#11-ai-integration)
12. [Frontend Architecture](#12-frontend-architecture)
13. [Backend Architecture](#13-backend-architecture)
14. [Deployment Plan](#14-deployment-plan)
15. [Non-Functional Requirements](#15-non-functional-requirements)
16. [Implementation Phases & Build Order](#16-implementation-phases--build-order)
17. [Unique Differentiators](#17-unique-differentiators)

---

## 1. Executive Summary

Vanguard CMS is a **luxury dark-mode Learning Management System** built as a full-stack Next.js application deployed on Vercel with a Supabase (PostgreSQL) backend. It targets educational institutions, online course creators, and corporate training departments who demand a premium, AI-native platform that goes far beyond a typical LMS.

The system combines:

- A feature-complete course and assessment engine
- Real-time live learning tools (virtual classroom, whiteboard, polls, office hours)
- A deep AI layer powered by the Google Gemini API (adaptive paths, essay grading, at-risk detection, semantic search, auto-captioning, course summarization, mentorship matching)
- Social and collaboration tools (study groups, peer review, mentorship, Q&A voting, collaborative notes, activity feed)
- Enterprise-grade operations (multi-tenant, SSO/SAML/LDAP, audit logs, semester management, compliance tracking, department hierarchy)
- Payments and monetization (Stripe/Razorpay, revenue sharing, coupons, invoicing, instructor payouts)
- Accessibility-first design (WCAG 2.1 AA, text-to-speech, colorblind modes, keyboard navigation, reading mode)
- Rich content types (embedded IDE for code courses, KaTeX math, SCORM/xAPI, H5P simulations, video captions, multilingual)
- Luxury visual identity (Echo Stack typography, FaultyTerminal WebGL, CardSwap GSAP, TextPressure variable font, Neural SVG lines)

**Total features:** 90+ across 18 categories.  
**Total DB Tables:** 75+  
**Total API Endpoints:** 130+  

---

## 2. Vision, Goals & Design Principles

### 2.1 Vision

To be the most premium, AI-native, and beautifully designed LMS available — one that institutions are proud to deploy and students love to learn in. Every screen should feel like it was crafted, not generated.

### 2.2 Product Goals

| Goal | Metric |
|------|--------|
| Course completion rate | > 70% platform average |
| Student satisfaction | > 4.5/5 avg rating |
| AI response latency | < 2s first token (streaming), < 5s summarization |
| System uptime | 99.9% |
| Accessibility | WCAG 2.1 AA compliant on all pages |
| Time-to-enroll | < 30 seconds for a returning student |
| Page load (LCP) | < 2.5s on 4G |
| API P95 response | < 300ms GET, < 500ms POST |

### 2.3 Design Principles

1. **Dark-first** — every surface is designed for dark mode; light mode is a secondary adaptation.
2. **AI-native** — Gemini is woven throughout the platform, not bolted on.
3. **Zero-friction learning** — students should spend cognitive energy on content, not UI.
4. **Luxury feel** — micro-animations, crisp typography, LightBeamButton CTAs, spatial hierarchy that signals quality.
5. **Memorable moments** — FaultyTerminal login, TextPressure hero, confetti on quiz pass, grayscale-to-color hover.
6. **Progressive disclosure** — complexity lives behind clicks, not on first glance.

### 2.4 Color Philosophy

Primary: Electric Lime `#c4ff00` on Deep Black `#0a0a0a`.  
Secondary: Violet `#8b5cf6` + Cyan `#06b6d4` for LightBeam gradients.  
Gold `#a78b71` for premium/AI elements.  
Every UI decision reinforces "this is not free software."

---

## 3. User Personas & Roles

### 3.1 Role Hierarchy

```
Super Admin (Tenant Owner / SaaS Operator)
  └── Admin (Institution Admin)
        ├── Instructor (Course Creator / Grader / Live Host)
        └── Student (Learner / Peer Reviewer / Mentor)
```

### 3.2 Role Definitions

#### Super Admin
- Owns a Tenant (institution or company)
- Configures branding, integrations, billing, SSO
- Creates Admins; accesses cross-tenant analytics
- Provisions, suspends, or deletes tenants

#### Admin
- Manages users, courses, enrollments, terms, departments
- Views all analytics and compliance reports
- Manages coupons, pricing, waitlists, audit logs
- Exports CSV/PDF reports; configures webhooks/API keys

#### Instructor
- Creates and publishes courses, modules, lessons (own only)
- Builds quizzes from question bank; grades submissions
- Runs live sessions, office hours; responds to forums
- Views analytics for own courses only

#### Student
- Browses catalog; self-enrolls; tracks progress
- Completes lessons, takes quizzes, submits assignments
- Participates in forums, study groups, peer review, mentorship
- Views own grades, certificates, badges, streaks
- Interacts with AI tutor; books office hours; joins live sessions

### 3.3 Permission Matrix

| Action | Super Admin | Admin | Instructor | Student |
|--------|------------|-------|-----------|---------|
| Create tenant | ✓ | — | — | — |
| Manage all users | ✓ | ✓ | — | — |
| Manage own profile | ✓ | ✓ | ✓ | ✓ |
| Create/edit/delete courses | ✓ | ✓ | own only | — |
| Publish courses | ✓ | ✓ | own only | — |
| Enroll students (bulk) | ✓ | ✓ | — | — |
| Self-enroll | — | — | — | ✓ |
| View all gradebooks | ✓ | ✓ | own courses | own grades |
| Grade submissions | ✓ | ✓ | ✓ | peer review only |
| Run live sessions | ✓ | ✓ | ✓ | — |
| View audit logs | ✓ | ✓ | — | — |
| Manage billing | ✓ | ✓ | — | — |
| Configure SSO | ✓ | — | — | — |
| Configure branding | ✓ | ✓ | — | — |
| AI tutor access | — | — | — | ✓ |
| At-risk report view | ✓ | ✓ | ✓ | — |
| Webhook config | ✓ | ✓ | — | — |

---

## 4. Design System

### 4.1 Color Palette

```css
:root {
  /* ─── Backgrounds ─── */
  --bg-base:        #0a0a0a;   /* deepest dark — page background */
  --bg-surface:     #141414;   /* cards, panels */
  --bg-elevated:    #1e1e1e;   /* hover states, modals */
  --bg-subtle:      #252525;   /* input fields, tags */

  /* Legacy aliases (v1 compatibility) */
  --bg-border:      #1f1f1f;   /* dividers and borders */

  /* ─── Brand Accent — Electric Lime ─── */
  --accent:         #c4ff00;   /* primary CTA, active nav */
  --accent-dim:     #8fb300;   /* hover darken */
  --accent-glow:    rgba(196,255,0,0.15);

  /* ─── LightBeam Palette (for CTAs, gradients) ─── */
  --brand-violet:   #8b5cf6;
  --brand-cyan:     #06b6d4;
  --brand-emerald:  #10b981;
  --brand-rose:     #f43f5e;
  --brand-amber:    #f59e0b;

  /* ─── Gold / Premium ─── */
  --gold:           #a78b71;
  --gold-light:     #c9b8a0;

  /* ─── Text ─── */
  --text-primary:   #f0f0f0;
  --text-secondary: #888888;
  --text-muted:     #555555;
  --text-inverse:   #0a0a0a;
  --text-disabled:  #404040;

  /* ─── Borders ─── */
  --border:         rgba(255,255,255,0.07);
  --border-active:  rgba(196,255,0,0.3);
  --bg-border-v1:   #1f1f1f;

  /* ─── Semantic ─── */
  --success:        #4ade80;
  --warning:        #fbbf24;
  --error:          #f87171;
  --info:           #60a5fa;

  /* ─── Glassmorphism ─── */
  --glass-bg:       rgba(255,255,255,0.03);
  --glass-border:   rgba(255,255,255,0.08);

  /* ─── Gradients ─── */
  --gradient-beam:  conic-gradient(from var(--gradient-angle), transparent 0%, #8b5cf6 40%, #06b6d4 50%, transparent 60%);
  --gradient-hero:  linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%);
  --gradient-card:  linear-gradient(145deg, #141414 0%, #0d0d0d 100%);
  --gradient-lime:  linear-gradient(135deg, #c4ff00 0%, #8fb300 100%);
}
```

### 4.2 Typography

```css
/* Load via Google Fonts + Fontshare */
/* Clash Display  → bold headlines (weights 600–700, tracking -0.04em) */
/* Satoshi        → body/UI text (weights 400–600)                      */
/* JetBrains Mono → code, stats, labels                                  */

/* Söhne / Inter fallbacks for non-landing pages */

--font-display:  'Clash Display', 'Söhne', 'Inter', sans-serif;
--font-body:     'Satoshi', 'Inter', system-ui, sans-serif;
--font-mono:     'JetBrains Mono', monospace;

/* Scale */
--text-xs:    0.6875rem;  /* 11px */
--text-sm:    0.8125rem;  /* 13px */
--text-base:  0.9375rem;  /* 15px */
--text-lg:    1.125rem;   /* 18px */
--text-xl:    1.375rem;   /* 22px */
--text-2xl:   1.75rem;    /* 28px */
--text-3xl:   2.25rem;    /* 36px */
--text-4xl:   3rem;       /* 48px */
--text-hero:  clamp(4rem, 10vw, 8.75rem); /* 64px–140px */
```

### 4.3 Spacing, Layout & Radius

```css
--spacing-xs:    4px;
--spacing-sm:    8px;
--spacing-md:    16px;
--spacing-lg:    24px;
--spacing-xl:    32px;
--spacing-2xl:   48px;
--spacing-3xl:   64px;

--radius-sm:     8px;
--radius-md:     12px;
--radius-lg:     20px;
--radius-xl:     28px;
--radius-pill:   9999px;

--sidebar-width: 240px;
--header-height: 64px;
--content-max:   1280px;
```

### 4.4 Animation Tokens

```css
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
--ease-brutal: cubic-bezier(0.77, 0, 0.175, 1);
--dur-fast:    120ms;
--dur-med:     300ms;
--dur-slow:    700ms;
```

### 4.5 Global Layout Structure

```
┌──────────────────────────────────────────────────────┐
│  TopBar (64px): Logo | Search | Notifs | Avatar      │
├──────────┬───────────────────────────────────────────┤
│          │                                           │
│ Sidebar  │       Main Content Area                   │
│ Nav      │       (max-width: 1280px, centered)       │
│ (240px)  │                                           │
│          │                                           │
└──────────┴───────────────────────────────────────────┘
```

**Sidebar nav items by role:**

- **Student:** Dashboard · My Courses · Discover · AI Tutor · Messages · Achievements · Calendar
- **Instructor:** Dashboard · My Courses · Live Sessions · Gradebook · Analytics · Messages
- **Admin:** Dashboard · Users · Courses · Reports · Payments · Compliance · Settings · Audit Logs

---

## 5. Component Library

### 5.1 LightBeamButton (Primary CTA)

```tsx
// src/components/ui/LightBeamButton.tsx
export interface LightBeamButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  gradientColors?: [string, string, string];  // default: ['#8b5cf6','#06b6d4','#8b5cf6']
  size?: 'sm' | 'md' | 'lg';                  // px-5/px-8/px-12
  loading?: boolean;                           // shows spinner
}
```

CSS property `--gradient-angle` animated via `@keyframes border-spin` (2s linear infinite).  
Uses three overlapping divs: rotating gradient border + inner dark bg + hover shine.

**Placement map:**

| Location | Variant | Label |
|----------|---------|-------|
| Landing hero | `lg` violet+cyan | "Start Learning Free" |
| Landing hero secondary | `md` cyan+emerald | "Explore Courses" |
| Course detail | `lg` violet+cyan | "Enroll Now" / "Enroll for $49" |
| Quiz start | `md` violet+cyan | "Start Quiz" |
| Assignment submit | `md` cyan+emerald | "Submit Assignment" |
| Live session card | `md` rose+amber | "Join Live Session" |
| Certificate modal | `lg` amber+emerald | "Download Certificate" |
| AI Tutor empty state | `md` violet+cyan | "Ask a Question" |
| Study group create | `sm` cyan+violet | "Create Group" |
| Checkout | `lg` emerald+cyan | "Complete Purchase" |

### 5.2 Core Component Inventory

| Component | Usage | Key Styling |
|-----------|-------|-------------|
| `GlassCard` | Course cards, stat panels, modals | `backdrop-blur(12px)` + `border: 1px var(--glass-border)` + lime glow on hover |
| `EchoStack` | Hero headings on all major pages | 5 layered `<span>` elements offset by 0.04em, colors #bfbfbf→#d9d9d9 |
| `StatTile` | Dashboard KPI tiles | Pastel-tinted bg, Clash Display 36px number, trend arrow |
| `DarkInput` | All form inputs | `bg: var(--bg-subtle)`, `border: 1px var(--border)`, lime focus glow |
| `ProgressRing` | Course/lesson progress | SVG circular, stroke = `var(--accent)` |
| `ProgressBar` | Lesson list completion | 2px lime bar on dark track |
| `ScoreBadge` | Quiz scores, grades | Pill with semantic color background |
| `AvatarStack` | Study group members, social proof | Overlapping circles, `z-index` stacked |
| `LiveBadge` | Active sessions | Pulsing red dot + "LIVE" label |
| `AIThinking` | AI response loading | Shimmer skeleton animation |
| `CodeMirrorEmbed` | Code editor lessons | Full IDE, syntax highlighting, run button |
| `KatexRenderer` | Math equations | Inline `$...$` and block `$$...$$` |
| `VideoPlayer` | Lesson video | Custom dark player, bookmarks, speed, PiP, CC |
| `ToastNotification` | System feedback | Top-right slide-in, auto-dismiss 4s |
| `NeuralLines` | AI Tutor background | SVG bezier paths, pulsing stroke-dasharray |
| `FaultyTerminal` | Login/404/onboarding bg | WebGL OGL shader, scanlines + glitch |
| `CardSwap` | Landing course showcase | GSAP 3D perspective card cycling |
| `TextPressure` | Landing hero H1 | Variable font wght 100→900 on cursor proximity |

---

## 6. Page-by-Page Blueprint

### PAGE 1 — Landing / Marketing Page

**Purpose:** Convert visitors to sign-ups. Impressively designed to stand out.

#### Section 1.1 — Navbar
- Sticky, 80px, `bg #0a0a0a/90%` + `backdrop-blur`
- Left: "VANGUARD" wordmark (Clash Display) + "· CMS" tagline
- Center: Features / Pricing / For Instructors / AI Tutor
- Right: "Log In" text link + "Start Free" LightBeamButton (lime bg)

#### Section 1.2 — Hero (FaultyTerminal + TextPressure + CardSwap)
- **Background:** FaultyTerminalBackground WebGL shader  
  `tint: '#c4ff00'` at `brightness: 0.15`, `glitchAmount: 0.8`, `curvature: 0.05`, `scanlineIntensity: 0.2`
- **Foreground left (60%):**
  - Kicker: "NEXT-GEN LEARNING PLATFORM" mono 11px lime uppercase
  - H1: TextPressure component → "MASTER YOUR CRAFT" (Clash Display, variable font wght 100→900 on proximity, `maxDistance: 150px`)
  - Subheading: "AI-powered courses. Live sessions. Real results." Satoshi 18px `--text-secondary`
  - CTAs: LightBeamButton "Start Learning Free" + ghost pill "Watch Demo"
  - Social proof: "12,000+ students enrolled" + AvatarStack (5 avatars)
- **Foreground right (40%):** CardSwap GSAP component — 4 course preview cards cycling  
  `delay: 3500, skewAmount: 5, verticalDistance: 50, easing: 'elastic'`

#### Section 1.3 — Stats Bar
- Full-width strip `bg: #141414`
- 4 stats with EchoStack on numbers: "12K+ Students" · "340 Courses" · "94% Completion" · "4.9★ Rating"

#### Section 1.4 — Philosophy / Narrative
- Hairline vertical divider, centered block
- Large italic quote: *"Learn differently."*
- 3-column grid: AI-Powered · Live Sessions · Certified Outcomes

#### Section 1.5 — Feature Showcase (Asymmetric 12-col CSS Grid)
- 8-col card: AI Tutor chat interface preview (with NeuralLines SVG)
- 4-col vertical pill: Student success story
- 5-col circle: Certificate preview mockup
- 7-col wide: Live classroom screenshot
- `clip-path` scroll reveal: `inset(0 100% 0 0) → inset(0 0 0 0)` at 700ms
- Image hover: `grayscale(20%) → grayscale(0%)` + `scale(1.05)`

#### Section 1.6 — AI Tutor Teaser (Neural Lines)
- Dark section, radial dot grid overlay (32px, white 8%)
- Central GlassCard: AI chat interface preview
- Floating satellite cards connected via SVG bezier curves (pulsing-branch animation)
- EchoStack: "Meet Your AI Tutor"
- Gold accent word, "Powered by Gemini" attribution badge

#### Section 1.7 — Pricing (3-tier)
- Free / Pro / Enterprise cards
- Center Pro card: lime border, "Most Popular" badge
- Monthly/Annual pill toggle
- Price in Clash Display 48px, lime checkmarks

#### Section 1.8 — Bespoke Service Cards
- 3-col: For Students / For Instructors / For Institutions
- GlassCards, 64×64 geometric icon (rotates 12° on hover)
- Hover: `rgba(255,255,255,0.06)` background

#### Section 1.9 — Footer
- 4-column: Brand summary / Navigation / Company / Contact
- Social icons in circular bordered containers
- Newsletter input + lime circular submit button

---

### PAGE 2 — Authentication (Login / Signup / Forgot Password / OTP)

**Purpose:** Beautiful, memorable entry point with WebGL drama.

**Layout:** Full-page split (desktop) — Left 50% FaultyTerminal WebGL, Right 50% dark form panel.

**Left panel:**
- Large EchoStack "VANGUARD"
- Tagline + 3 floating stat badges
- `tint: '#c4ff00'`, `glitchAmount: 1.2`

**Right panel — Login:**
- "Welcome back" Clash Display 36px
- Email + Password DarkInputs (lime focus glow)
- "Remember me" toggle + "Forgot password?" link
- LightBeamButton "Sign In" (full width)
- OR divider + "Continue with Google" ghost button
- Sign-up link

**Right panel — Signup (Multi-step):**
- Progress dots (3 steps) top-center
- Step 1: Email + Password
- Step 2: Name + Role cards (Student / Instructor / Institution — tap to select)
- Step 3: Interest tags (pill chips, multi-select)

**Right panel — Forgot Password:**
- Email input → OTP sent
- 6-digit OTP grid inputs (auto-advance on type)
- New password + confirm (10-min validity indicator)

---

### PAGE 3 — Student Dashboard

**Layout:** Sidebar + main content. Greeting: "Good morning, [Name] 👋" + date + notification bell.

**Section 3.1 — Stat Row (4 StatTiles)**
- Courses Enrolled (lime tint) · Hours Learned (amber) · Tests Passed (green) · Average Score (purple)
- Each: Clash Display 36px number + trend arrow + Satoshi label

**Section 3.2 — Weekly Progress Chart**
- Bar chart Mon–Sun, height = study hours
- Active day: lime; others: `#252525`
- Chart.js dark theme, animate on mount

**Section 3.3 — My Courses Grid**
- Tab filters: All · Mandatory · Completed · Recommended
- 2-column course cards with progress bars (lime), due date badge, "Continue" CTA on hover

**Section 3.4 — Upcoming Lessons**
- Week calendar row: day abbreviation + date circle; active day = lime filled
- Lesson list: title + instructor avatar + time + duration + type tags

**Section 3.5 — AI Tutor Quick Access (Sidebar Widget)**
- GlassCard with AI branding
- Last 3 conversation snippets
- "Open Chat →" CTA

**Section 3.6 — Achievements Sidebar Widget**
- Recent badges with glow
- XP bar with progress
- Streak count (🔥 + days)
- Leaderboard position teaser

---

### PAGE 4 — Course Library / Catalog

**Section 4.1 — Header + Search**
- EchoStack H1: "Course Library"
- 60%-width search bar, dark glass input
- Tab pills: Popular · All · Live · Recorded

**Section 4.2 — Filter Row**
- Pricing range slider ($0–$350)
- Direction/Level/Duration dropdowns (pill style with chevrons)
- Category filter pills (horizontal scroll)
- Active filters shown as dismissible tags

**Section 4.3 — Category Rows (Horizontal Scroll)**
- Row label: category name (Satoshi 18px bold)
- 4-visible horizontal scroll of course cards
- Course card: thumbnail (grayscale→color on hover) + play overlay + heart icon + title + level pill + instructor avatar + rating stars + price + "View Details →"

**Section 4.4 — Featured Course Banner**
- Full-width GlassCard
- Left: title + instructor + stats; Right: thumbnail with play button
- LightBeamButton "Enroll Now"

---

### PAGE 5 — Course Detail Page

**Section 5.1 — Hero**
- Thumbnail fills top 50% with overlay gradient
- Floating glass card (bottom center): title + instructor + duration + price
- LightBeamButton "Enroll" + ghost "Preview"
- Tab nav: Overview · Curriculum · Instructor · Reviews

**Section 5.2 — Overview Tab**
- 3-col: What you'll learn / Requirements / Who it's for
- Stats row: lesson count + hours + enrolled + last updated
- Expandable description

**Section 5.3 — Curriculum Tab**
- Accordion modules; each: lesson count + time
- Expanded: lesson list with lock/unlock + duration + type icon
- Preview-unlocked lessons playable inline

**Section 5.4 — Instructor Tab**
- Large profile card: avatar + EchoStack name + gold role badge
- Bio + stats (students, courses, rating)
- Other courses horizontal row

**Section 5.5 — Reviews Tab**
- Rating breakdown: 5-star horizontal bar chart
- Review cards: avatar + name + date + stars + text
- Pagination

---

### PAGE 6 — Lesson Viewer

**Layout:** Full-screen. Minimal chrome.

**Top bar:** Course title + breadcrumb + progress % + X close  
**Main area:** Custom dark video player (Video.js dark skin)  
**Right panel (320px, collapsible):** Curriculum sidebar — all lessons, current highlighted in lime, completion checkboxes  
**Bottom:** "Previous Lesson" ghost + LightBeamButton "Mark Complete & Next"

**Player features:**
- Speed selector: 0.5× · 0.75× · 1× · 1.25× · 1.5× · 2×
- Picture-in-Picture (PiP)
- Bookmark timestamps (saved to lesson notes)
- Quality selector (HLS)
- CC/subtitles toggle + language selector
- Keyboard: Space (play/pause), M (mute), F (fullscreen), ← → (seek 10s)

**Lesson type renderers:**
- **Text/Article:** Rich text with KaTeX, read mode toggle, TTS button
- **Code:** CodeMirror 6 IDE (full-width), Run button, test case results, syntax highlighting
- **PDF:** Inline viewer with download button
- **Math:** KaTeX block renderer
- **SCORM:** Sandboxed iframe, `sandbox` attribute, xAPI event capture
- **H5P/Simulation:** Embedded iframe, postMessage completion capture

**Side panels:**
- Notes panel (slide-in from right): Markdown editor, timestamp auto-tagging for video
- AI Tutor floating button (bottom-right) → chat overlay
- Resources tab: PDF downloads, external links

---

### PAGE 7 — Quiz / Assessment

**Layout:** Centered, max-width 720px. Clean and focused.

**Header:** Question counter + ProgressBar (lime) + circular timer (lime ring depletes)  
**Question card:** Clash Display question text (with KaTeX support)  
**Answer options:** GlassCards, hover glow, selected = lime border + dim bg  
**Navigation:** Previous ← → Next + flag question button + question nav sidebar (answered/unanswered indicators)  
**Submit:** LightBeamButton "Submit Quiz" (confirmation modal)

**Proctoring overlay (if enabled):**
- Tab-switch warning toast
- Webcam indicator (top-right corner, small)
- Strike counter visible

**Post-Quiz Results:**
- Large score: "82%" Clash Display + EchoStack
- Pass/Fail badge pill (green / red)
- Per-question breakdown: correct (lime check) / incorrect (red X) + correct answer shown
- LightBeamButton "Retry" or "Next Lesson"
- **GSAP confetti on pass** (particles burst from score)

---

### PAGE 8 — Admin Dashboard

**Sidebar extra items:** User Mgmt · Course Mgmt · Analytics · Revenue · Compliance · Settings · Audit Logs

**Section 8.1 — Top Stats:** Total Students + growth · Active Courses · Total Revenue + daily · Platform Activity hours

**Section 8.2 — Revenue Overview**
- Balance card (lime gradient)
- Line chart: revenue over time (Recharts, dark)
- Transaction table: Order ID / Date / Course / Student / Status / Amount
- Status pills: Success (lime) · Pending (amber) · Failed (red)

**Section 8.3 — User Management**
- Search + role filter + status filter
- Table: Avatar + Name + Role + Courses + Last Active + Status + Actions
- Bulk actions: export CSV, deactivate, assign role

**Section 8.4 — Course Management**
- Grid/list toggle; course cards with enrollment + revenue + status + edit/delete

**Section 8.5 — At-Risk Panel**
- Student list sorted by risk score (0–100)
- Risk level pills: High (red) / Medium (amber) / Low (green)
- "Intervene" CTA per student

---

### PAGE 9 — Instructor Dashboard

**Sections:**
- StatTiles: My Students · My Courses · Total Earnings · Hours Taught
- Session group cards: upcoming live sessions (session name + time + student count + join CTA)
- Course performance cards (horizontal scroll): title + enrolled + avg score + completion %
- Recent student questions (forum/DM)
- Revenue chart (line, dark Recharts)
- Upcoming office hours calendar strip

---

### PAGE 10 — AI Tutor Chat

**Background:** `#0a0a0a` + radial dot grid + NeuralLines SVG animation (subtle)

**Left panel (320px):** Conversation history list (per-course, with course thumbnail + last message preview)

**Center — Chat area:**
- User messages: right-aligned, `bg: var(--accent)`, `color: var(--text-inverse)`
- AI messages: left-aligned, GlassCard
- Streaming text: character-by-character reveal animation
- Code blocks: syntax highlighted, copy button
- Math: KaTeX rendered inline

**Top bar:** "VANGUARD AI" (Clash Display) + "Powered by Gemini" gold badge + current course context pill

**Bottom input:** DarkInput + voice icon + send LightBeamButton  
**Above input:** Suggested question pill chips (3 rotating suggestions)

**Instructor view:** Anonymized conversation review panel

---

### PAGE 11 — Certificates & Achievements

**Grid:** Earned certificates (GlassCards)  
**Each card:** Course name + completion date + grade + LightBeamButton "Download PDF"

**Certificate PDF (ReportLab):**
- Dark luxury template
- Student name in Clash Display, gold accents
- Verification QR code (links to `/verify/{code}`)
- Vanguard CMS logo + instructor signature line

**Public verify page** (`/verify/{code}`): Shows certificate info without login required

**Badges section:** Icon grid with hover details tooltip  
**Points & streak:** Current XP bar, streak calendar (GitHub contribution graph style, lime squares)

---

### PAGE 12 — Analytics / Progress

**Sections:**
- Overall progress ring (large circular gauge, lime fill)
- Weekly study hours area chart
- Per-course progress bars
- Score history line chart
- AI analysis card: "Strengths" + "Weaknesses" + recommended actions
- Leaderboard position (global + per-course tabs)
- Streak calendar heatmap

---

### PAGE 13 — Profile & Settings

**Tabs:** Profile · Notifications · Billing · Privacy · Appearance

- **Profile:** Avatar upload + cover photo + bio + social links + skills tags
- **Notifications:** Per-event toggle switches (in-app / email / push)
- **Billing:** Subscription tier + payment methods + invoice history download
- **Appearance:** Dark/Light/System toggle + accent color picker + font size control + colorblind mode
- **Privacy:** Account deletion (GDPR), connected accounts, active sessions

---

### PAGE 14 — Mobile App Layout

**Bottom tab nav:** Home · Search · + (create/record) · Library · Profile  
**Mobile card pattern:** Full-width stacked cards  
**Gestures:** Swipe to dismiss, swipe lesson to mark complete  
**Offline indicator:** Queue icon with download progress

**Key mobile adaptations:**
- Dashboard → vertical scroll, compact cards
- Course detail → tabbed bottom sheet
- Lesson viewer → landscape lock + minimal controls
- AI Tutor → full-screen chat (WhatsApp-like layout)
- Quiz → same centered card pattern

---

## 7. Animation System

### 7.1 Page Load Sequence

```
0ms    : FaultyTerminal WebGL initializes (login/landing)
400ms  : Sidebar slides in (translateX -100% → 0, ease-smooth)
600ms  : Header fades + slides down (opacity 0→1, translateY -20→0)
800ms  : StatTiles stagger in (each +100ms, translateY 30→0, ease-spring)
1000ms : Charts draw in (strokeDashoffset, bar heights from 0)
1200ms : Course grid reveals (clip-path stagger, ease-brutal)
```

### 7.2 TextPressure (Landing Hero)

```typescript
// Variable font: Clash Display (supports wght)
// On mousemove:
maxDistance: 150          // px radius of effect
atCursor:    { wght: 900, wdth: 125 }
atEdge:      { wght: 100, wdth: 75 }
// Per <span> character, getBoundingClientRect() each frame
// requestAnimationFrame, 60fps
// Each char: lerp toward target weight at 0.12 factor
```

### 7.3 CardSwap (Landing, GSAP)

```typescript
// 4 course preview cards in perspective container
delay: 3500        // ms between swaps
skewAmount: 5      // degrees
verticalDistance: 50  // px
easing: 'elastic'
// Cards positioned absolute, z-index managed by GSAP timeline
// 3D perspective: transformPerspective(800px)
```

### 7.4 FaultyTerminal (WebGL, OGL)

```typescript
// Parameters:
tint: '#c4ff00'        // login overlay (lime)
glitchAmount: 0.8      // landing / 1.2 login
curvature: 0.05        // CRT curve
scanlineIntensity: 0.2
// On resize: gl.viewport recalculate
// RAF loop for continuous animation
```

> ### ⚠️ CRITICAL IMPLEMENTATION GAP — FaultyTerminal GLSL Shader Code Not Written
>
> **Status: Showstopper. The most visually distinctive surface of the entire application is currently unimplemented at the code level.**
>
> The section above documents the *configuration parameters* for the FaultyTerminal effect (tint, glitchAmount, curvature, scanlineIntensity), but the actual shader code that produces the effect has never been written. The following assets and code are entirely absent and must be authored from scratch or sourced before the login page and landing page can be rendered:
>
> **Missing artifacts:**
> - **Vertex shader (`faulty-terminal.vert.glsl`):** Must transform clip-space geometry and pass UV coordinates to the fragment stage. For a fullscreen quad effect, this is a passthrough shader, but it must be written and compiled via OGL's `Program` class.
> - **Fragment shader (`faulty-terminal.frag.glsl`):** This is the core of the effect. It must implement all of the following using GLSL:
>   - **CRT curvature distortion:** Barrel-distort UV coordinates by the `curvature` factor (typically `uv = (uv - 0.5) * (1.0 + curvature * dot(uv - 0.5, uv - 0.5)) + 0.5`) before sampling.
>   - **Scanline overlay:** Compute `sin(uv.y * resolution.y * π)` modulated by `scanlineIntensity` and multiply into the final color.
>   - **RGB channel-split glitch:** On each frame, use a time-seeded pseudo-random function (e.g., `fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453)`) to shift the R and B channels horizontally by `glitchAmount * noise`. The glitch should fire as intermittent horizontal bands, not uniformly.
>   - **Tint application:** Mix the final RGB output toward `tint` (e.g., `#c4ff00`) at a low `brightness` value (0.15 on landing, higher on login) using `mix(color, tintColor, tintStrength)`.
>   - **Vignette:** Optional but specified — darken corners via `smoothstep` on distance from center.
> - **OGL setup code (`FaultyTerminal.ts`):** The TypeScript component must: create an OGL `Renderer` and `Camera`, build a fullscreen `Triangle` geometry (OGL's built-in primitive), compile the vertex + fragment shaders into an OGL `Program`, pass uniforms (`uTime`, `uResolution`, `uTint`, `uGlitchAmount`, `uCurvature`, `uScanlineIntensity`) on every `requestAnimationFrame` tick, and call `gl.viewport` on `ResizeObserver`.
>
> **Resolution options (choose one before coding begins):**
>
> | Option | Effort | Notes |
> |--------|--------|-------|
> | Author shaders from scratch | High (1–3 days for a GLSL-experienced dev) | Full control, exact match to design spec |
> | Find matching open-source OGL/GLSL CRT effect and adapt | Medium (½–1 day) | Search GitHub for `ogl crt glsl` or `glsl scanline crt shader`; adapt tint + glitch uniforms |
> | Replace OGL with a CSS/canvas fallback | Low–Medium | Scanlines via CSS `repeating-linear-gradient`; glitch via `CSS clip-path` animation. Loses GPU CRT distortion but is functional |
> | Use a Three.js ShaderMaterial example and port to OGL | Medium | Three.js has many CRT examples; OGL `Program` API is similar |
>
> **Risk:** If this gap is not resolved in Phase 1, the login page (`/login`) and the landing page hero will render with a blank black canvas instead of the signature WebGL effect. Every other page is unaffected, but the first impression of the product — the most important visual moment — will be broken.

### 7.5 EchoStack Text

```html
<div class="echo-stack">
  <span class="echo-4">LEARN</span>  <!-- furthest, #bfbfbf -->
  <span class="echo-3">LEARN</span>  <!-- #c8c8c8 -->
  <span class="echo-2">LEARN</span>  <!-- #d2d2d2 -->
  <span class="echo-1">LEARN</span>  <!-- #dcdcdc -->
  <span class="echo-fg">LEARN</span> <!-- foreground, #f0f0f0 -->
</div>
<!-- Each layer offset: translateX(-0.04em * n) translateY(-0.04em * n) -->
<!-- Scroll-triggered: layers animate from 0 → final offset, 500ms stagger -->
```

### 7.6 NeuralLines (AI Tutor Section)

```typescript
// SVG bezier paths (cubic)
// stroke-dasharray animated: dashes travel along paths
// opacity: 0.4 → 0.7 pulsing at 2s interval (CSS keyframes)
// Secondary dashed lines at 45% opacity for layering
// Mouse parallax: paths subtly shift via transform on mousemove
// Branch animation: secondary lines fork from main at midpoints
```

### 7.7 Chart Animations

```
Bar charts   : columns height 0→target (staggered, ease-spring, 800ms)
Line charts  : path strokeDashoffset 100%→0% (800ms, ease-smooth)
Ring/donut   : strokeDasharray transition (ease-spring)
Area charts  : clip-path reveal (left to right, 800ms)
```

### 7.8 Interaction States

```
Card hover   : scale(1.02), border-color → var(--border-active), lime box-shadow 0 0 40px var(--accent-glow)
Image hover  : filter grayscale(20%→0%), scale(1.05), 300ms ease-smooth
Button hover : scale(1.03), brightness(1.1), ease-spring 300ms
Button active: scale(0.97), 120ms
Sidebar item : lime pill bg slides (View Transition API, 200ms)
Modal open   : scale(0.95→1) + opacity(0→1), backdrop blur in
Quiz correct : pulse green + GSAP confetti burst from answer card
```

### 7.9 Navigation Transitions

```
Route change : current page fade + slide left (translateX 0→-30px, opacity 1→0)
             : new page enter from right (translateX 30px→0, opacity 0→1)
             : 300ms ease-smooth
Sidebar item : View Transition API for lime pill indicator
```

---

## 8. Feature Specifications

### Category 1 — Authentication & Roles

#### F-AUTH-01: Email + Password Registration
- Fields: name, email, password (min 8 chars, 1 uppercase, 1 number)
- Email verification link via SMTP; account activates on click
- JWT issued (access: 15m HS256, refresh: 7d httpOnly cookie)
- Multi-step signup UI (email → role selection → interests)

#### F-AUTH-02: Google OAuth 2.0
- "Continue with Google" on login + register
- Scopes: `openid email profile`
- First login: creates user with `google` provider; subsequent: matches by email

#### F-AUTH-03: JWT Authentication
- Access token: 15-min expiry, HS256 signed
- Refresh token: 7-day expiry, httpOnly cookie
- `/auth/refresh` issues new access token
- Token blacklist in SQLite/Redis for logout

#### F-AUTH-04: Password Reset
- "Forgot password" → 6-digit OTP to email (valid 10 min)
- OTP grid UI (6 separate inputs, auto-advance)
- Password history check (last 5 passwords blocked)

#### F-AUTH-05: Role Assignment
- Admin assigns roles per user per tenant
- Role changes take effect on next login

#### F-AUTH-06: Profile Management
- Avatar upload (base64 or file path), bio, display name, timezone, language
- Notification preferences per-event (in-app / email / push)
- Connected accounts (Google), delete account (GDPR)
- Colorblind mode, font size preference

#### F-AUTH-07: SSO / SAML 2.0 / LDAP (Enterprise)
- Per-tenant SAML IdP configuration: metadata URL, entity ID, ACS URL
- LDAP: host, port, bind DN, search base, attribute mapping
- JIT provisioning (auto-create user on first SSO login)
- Nightly LDAP sync to deactivate removed users

---

### Category 2 — Course Management

#### F-COURSE-01: Course Creation
- Fields: title, description (rich text), thumbnail, category, tags, difficulty (beginner/intermediate/advanced), language, estimated duration, visibility, pricing, prerequisites
- Auto-saves as draft; revision history

#### F-COURSE-02: Module & Lesson Builder
- Drag-and-drop module ordering (sortable JS)
- Lesson types: Video · Text/Article · PDF · Code (CodeMirror) · Math (KaTeX) · SCORM · H5P/Simulation · Quiz · Assignment
- Unlock conditions per module (prerequisite module)

#### F-COURSE-03: Publish / Draft / Archive Workflow
- States: Draft → Review → Published → Archived
- Enrollment open/close dates; course start/end dates
- Visibility: Public (catalog) / Unlisted (link only) / Private (invite only)

#### F-COURSE-04: Course Catalog
- Grid and list view toggle; infinite scroll or pagination
- Filters: category, difficulty, language, duration, price, rating, instructor
- Sort: newest, most popular, highest rated, price (asc/desc)
- Keyword search + AI semantic search

#### F-COURSE-05: Enrollment
- Student self-enrolls (free or post-payment)
- Admin bulk-enrolls via CSV upload (email, course_slug)
- Waitlist when capacity full (FIFO); prerequisite enforcement
- Free / paid / coupon-gated enrollment

#### F-COURSE-06: Progress Tracking
- Lesson completion tracked per user; module = all lessons done
- Course completion = all required modules + passing grade
- "Resume where you left off" — stores `last_lesson_id`
- Video watch percentage tracked (min 80% to mark complete)
- Code lesson: pass all test cases to mark complete

#### F-COURSE-07: Semantic Search
- Keyword search across titles, descriptions, tags, lesson content
- AI semantic search via Gemini embeddings: "something about async Python" → relevant lessons
- Results ranked by relevance + enrollment count
- Search history saved per user; recent searches shown

---

### Category 3 — Assessments & Grading

#### F-ASSESS-01: Question Bank
- Global bank per tenant, scoped by course or subject
- Types: MCQ (single/multi), True/False, Short Answer, Essay, Fill-in-blank, Matching, Drag-and-drop ordering
- Per question: difficulty, topic tags, estimated time, point value
- CSV import; search/filter by type/difficulty/topic

#### F-ASSESS-02: Quiz Builder
- Select from bank OR create inline
- Randomize question order; randomize answer order (MCQ)
- Draw N random from bank pool (different per student)
- Timer: per-quiz or per-question
- Passing score %, max attempts, show-answers policy
- Proctoring toggle; availability window (from/until dates)

#### F-ASSESS-03: Quiz Taking (Student)
- Timer displayed prominently (circular ring depleting)
- Auto-save every 30 seconds (no data loss on disconnect)
- Auto-submit on timer expiry
- Tab-switch detection via `visibilitychange`; 3 strikes = auto-submit + flag
- Webcam snapshot every 60s (proctoring mode)
- Question navigation sidebar (answered/unanswered/flagged)
- Flag questions for review before submit

#### F-ASSESS-04: Assignment Builder
- Title, description (rich text + KaTeX), due date, max score
- Submission types: file upload (PDF/ZIP/images), text entry, URL, mixed
- Rubric builder: criteria × grade level columns with descriptors + points
- Late submission: allow or block; penalty % per day configurable
- Group assignments: submit as team of N students

#### F-ASSESS-05: Submission & Grading Workflow
- Student submits before deadline (or late with penalty)
- Instructor grades via rubric click-to-score or direct entry
- Written feedback per submission
- AI essay grading assist (Gemini) — instructor reviews before posting (human-in-the-loop)
- Plagiarism scan (similarity % vs. past submissions + optional Copyscape)
- Peer review round (configurable: enabled, N peers, weight %)
- Grade override with mandatory note (audit logged)

#### F-ASSESS-06: Gradebook
- Per-course: all students × all assessments matrix
- Weighted average (configured weights per type: quiz/assignment/participation/peer)
- Pass/fail status; letter grade mapping (A/B/C/D/F or custom scale)
- Export to CSV; bulk grade import via CSV
- Grade history (audit trail); student view of own grades only

#### F-ASSESS-07: Competency-Based Progression (Gates)
- Admin marks modules/lessons as gates
- Student cannot advance past gate until minimum score
- "You need 70% on Quiz 2 to unlock Module 3" message

#### F-ASSESS-08: Retake Policies & Extensions
- Per-assignment: grace period window (hours after deadline, no penalty)
- Per-quiz: retake cooldown (e.g., 1h wait) + max attempt cap
- Admin/Instructor can grant individual extension with reason note

---

### Category 4 — Live Learning

#### F-LIVE-01: Virtual Classroom
- Schedule with: title, date/time, duration, linked course
- Provider: Zoom API / Google Meet API / Jitsi self-hosted
- Session appears in course page + student calendars
- Status: Scheduled → Live → Ended → Recording Available

#### F-LIVE-02: Session Recordings
- Auto-record via Zoom/Meet API on session start
- Recording URL stored via webhook (Zoom `recording.completed`)
- Auto-attached to course as Video lesson
- Searchable by title, date, course

#### F-LIVE-03: Interactive Whiteboard
- Embedded Excalidraw/Miro iframe during sessions
- Instructor controls draw permissions per participant
- Screenshot saved to session record on end

#### F-LIVE-04: Office Hours Booking
- Instructor sets available slots (recurring weekly/biweekly or one-off)
- Student books (first-come, first-served); calendar view
- Auto-generates personal meeting link per booking
- Cancellation with notification (min 1h notice enforced)
- Email confirmation to both parties

#### F-LIVE-05: Live Polls & Q&A
- Instructor launches poll during session: MCQ / word cloud / rating
- Students vote; real-time results displayed
- Q&A queue: students submit; instructor sees ordered queue; upvoting; answered/unanswered status

---

### Category 5 — Advanced AI (Gemini-Powered)

#### F-AI-01: AI Tutor Chat
- Per-course context: Gemini receives course title, module names, lesson summaries as system prompt
- Multi-turn conversation (history stored per course per user in DB)
- Streaming responses via Gemini SDK (SSE)
- Gemini cites specific lessons when relevant
- Code blocks, KaTeX math rendered in responses
- Instructor can review anonymized conversations

#### F-AI-02: Adaptive Learning Path
- After each quiz attempt, Gemini evaluates weak areas (low-scoring topics)
- Recommends: re-read Lesson X, try Practice Quiz Y, watch Supplementary Video Z
- Shown on Student Dashboard "Suggested Next Steps" section
- Path refreshes after every major assessment

#### F-AI-03: At-Risk Student Detection
- Nightly background job per course
- Inputs to Gemini: days since last login, lesson completion %, quiz avg score, forum participation, assignment on-time rate
- Returns: risk score (0–100), risk level (low/medium/high), top 3 factors, suggested intervention
- Admin/Instructor dashboard flag with "Intervene" CTA
- Auto-email sent to at-risk students (configurable on/off)

#### F-AI-04: AI Essay Grader
- Instructor activates on assignment; Gemini receives assignment description + rubric + student text
- Returns: per-criterion score, confidence %, written feedback paragraph
- Instructor reviews → accept / modify / reject (human-in-the-loop always)
- AI grade stored separately from final grade until accepted

#### F-AI-05: Lesson Summarizer
- One-click "Summarize" button on any text or video lesson
- Text lessons: Gemini reads content → 3-5 bullet TL;DR (Markdown)
- Video lessons: Gemini reads auto-generated VTT captions as input
- Summary cached in DB (not regenerated unless lesson content changes)
- Student can copy or download as PDF

#### F-AI-06: AI Quiz Generator
- Instructor selects lesson → "Generate Quiz" button
- Gemini reads lesson content/captions → returns N questions (5–20, configurable) by type
- Instructor reviews, edits, approves → added to question bank
- Questions auto-tagged with lesson topic tags

#### F-AI-07: Semantic Search
- Query embedded → matched against `content_embeddings` table
- Ranked by cosine similarity (not just keyword match)
- Scope: lesson titles, lesson text, forum posts, Q&A answers
- Implemented via Gemini `text-embedding-004` API or pgvector

#### F-AI-08: Auto-Captioning
- On video upload: background Cron job extracts audio and sends to OpenAI Whisper API
- Audio → Whisper API transcription → VTT file
- Gemini post-processes for punctuation/formatting
- VTT stored, linked to lesson, captions searchable

#### F-AI-09: Course Recommendations
- "Recommended for you" on Student Dashboard
- Gemini receives: enrolled courses, completed topics, badges, career goals (from profile)
- Returns 3 recommendations with reasoning
- Updated weekly via background job

#### F-AI-10: Mentorship Matching (AI-Assisted)
- Gemini matches mentor/mentee pairs based on profile similarity + complementary skills
- Monthly check-in prompt generated by Gemini
- Match explanation shown to both parties

---

### Category 6 — Social & Collaboration

#### F-SOCIAL-01: Study Groups
- Create/join groups within a course (public/private, max members)
- Real-time group chat (WebSocket)
- Shared note space (collaborative Markdown editor, real-time sync)
- Group file sharing; group leaderboard (points among members)

#### F-SOCIAL-02: Peer Review
- Instructor enables on assignment; N peers assigned randomly per submission
- Reviewers use same rubric as instructor
- Peer scores averaged + weighted (configurable % of final grade)
- Student sees anonymized feedback after deadline
- Instructor can override/discard any peer score

#### F-SOCIAL-03: Mentorship Matching
- Students opt-in (as mentor or mentee); fill profile (skills, goals, availability, topics)
- AI matches based on profiles; match request → both must accept
- Matched pair gets private message thread
- Monthly system check-in prompt

#### F-SOCIAL-04: Activity Feed
- Social stream on Dashboard: enrollments, completions, badges, top scores, announcements
- Filter: courses I'm in / all users / friends/group members
- Like + comment on feed items (🔥 👏 ❤️ reactions)

#### F-SOCIAL-05: Collaborative Notes
- Per-lesson shared Markdown editor (opt-in toggle)
- Real-time cursor sync (WebSocket); all participants see each other's cursors
- Note versioning (last 30 days); student can fork to private copy

#### F-SOCIAL-06: Lesson Q&A Voting
- Per-lesson Q&A section (separate from forum)
- Students post questions; others upvote
- Instructor or AI can mark answer as "Accepted"
- Sort: most voted / newest / unanswered
- Instructor notified when question crosses 5 upvotes

---

### Category 7 — Advanced Assessment Add-ons

#### F-ADVASSESS-01: Proctoring
- Tab-switch detection (`visibilitychange` + `blur` events), logged with timestamp
- Copy/paste detection in essay fields (`paste` event suppression + log)
- Webcam snapshot every 60s (requires `getUserMedia` permission)
- Snapshots flagged by Gemini (face not visible / multiple faces)
- Full proctoring report per attempt for instructor
- 3 tab-switches = automatic submission + flagged status

#### F-ADVASSESS-02: Plagiarism Detection
- Text compared against: previous submissions (same course) + optional Copyscape API
- Similarity % in grading panel; highlighted matched segments
- Auto-flag if > configurable threshold (default 30%)

#### F-ADVASSESS-03: Rubric Builder
- Instructor creates named reusable rubrics
- Grid: criteria rows × performance level columns (Exemplary / Proficient / Developing / Beginning)
- Each cell: descriptor text + point value
- Grader clicks cells to score; total auto-calculated

#### F-ADVASSESS-04: Grace Period & Retake Management
- Per-assignment: grace window (hours after deadline, no penalty applied)
- Per-quiz: retake cooldown + max attempt count
- Admin/Instructor: grant one-time extension per student (reason required, audit logged)
- Extension stored in DB; respected by submission validator

---

### Category 8 — Rich Content & Media

#### F-CONTENT-01: Embedded Code Editor
- CodeMirror 6 in-browser IDE (lesson type: "Code")
- Supported: Python, JavaScript, TypeScript, Java, C++, SQL, HTML/CSS
- "Run" button → code sent to backend, executed via Judge0 sandbox (5s timeout, no network, full isolation)
- Test cases: instructor defines input → expected output pairs
- Pass/fail shown inline; student's last code auto-saved

#### F-CONTENT-02: Math / KaTeX Renderer
- `$...$` inline LaTeX, `$$...$$` block LaTeX
- Live preview in editor; KaTeX.js client-side rendering
- Available in: lesson content, quiz questions, forum posts, assignment descriptions

#### F-CONTENT-03: SCORM / xAPI Support
- Upload .zip SCORM 1.2 or 2004 package
- Backend parses `imsmanifest.xml` (SCO list + sequence)
- Served from `/scorm/{lesson_id}/` in sandboxed iframe with `sandbox` attribute
- xAPI statements → local LRS endpoint; completion + score synced to lesson progress

#### F-CONTENT-04: H5P / Interactive Simulations
- Lesson type "Simulation" = embed URL (H5P.org, GeoGebra, PhET)
- `postMessage` listener captures completion events from iframe
- Completion event → lesson progress update

#### F-CONTENT-05: In-Lesson Notes & Highlights
- "Take Notes" toggle → side panel with Markdown editor
- Video: note auto-tags with current timestamp
- Text article: highlight text (stored as `{start, end}` character offsets)
- Notes exportable as PDF ("My Study Notes for Course X")

#### F-CONTENT-06: Multilingual Support
- UI language toggle: English / Hindi / Spanish / French (i18next)
- Per-lesson content translation: admin uploads translated text/video per locale
- `content_translations` table with `{title, description, content_text}` per language
- User preferred language applied by default

#### F-CONTENT-07: Video Subtitles / Captions
- Auto-generated VTT (Whisper) + manual VTT/SRT upload
- Player: CC toggle, language selector
- Captions full-text searchable (VTT content indexed in DB)

---

### Category 9 — Payments & Monetization

#### F-PAY-01: Course Pricing Tiers
- Free / One-time purchase / Subscription (monthly/annual) / Bundle
- Multiple currencies (Stripe handles conversion)
- Stripe Price IDs per plan; Razorpay as alternative

#### F-PAY-02: Coupon Codes
- Admin creates: code, discount type (% or flat), value, max uses, expiry, per-user limit
- Scope: all courses / specific course(s) / category
- Bulk coupon generation (N unique codes)
- Real-time validation on checkout

#### F-PAY-03: Instructor Revenue Share
- Per-course split: platform % + instructor % (default 30/70)
- Payout threshold: $50 minimum accumulation
- Stripe Connect for instructor onboarding
- Monthly payout report per instructor

#### F-PAY-04: Invoice & Billing
- Auto-generated invoice on every successful payment (ReportLab PDF)
- Fields: invoice number, student name, course, amount, date, tax, payment method
- Stripe webhooks: `payment_intent.succeeded` + `payment_intent.payment_failed`

#### F-PAY-05: Purchase History (Student)
- All transactions: date, course, amount, status
- Download receipt PDF per transaction
- Refund request → opens support ticket (manual admin review)

---

### Category 10 — Integrations

#### F-INTG-01: Zoom Integration
- Admin configures Zoom OAuth app credentials per tenant
- Instructor schedules session → platform creates Zoom meeting via API (waiting room ON, recording ON by default)
- Recording webhook → stored in DB, attached as Video lesson

#### F-INTG-02: Google Meet Integration
- Google Calendar API + Meet link generation
- Meeting auto-added to instructor's Google Calendar

#### F-INTG-03: Google Calendar Sync
- Student + instructor connect Google Calendar (OAuth)
- All deadlines + live sessions synced as calendar events
- Updates propagated on edit/delete; toggle per enrollment

#### F-INTG-04: Slack / Discord Notifications
- Admin configures webhook URL per channel
- Triggers: new enrollment, deadline reminder (24h), grade posted, announcement, live session starting (15m before)
- Markdown/rich text message template customizable per event

#### F-INTG-05: Google Drive Import
- Instructor connects Google Drive (OAuth)
- "Import from Drive" → Google Picker → file → platform storage
- Supported: PDF, MP4, DOCX, PPTX, Google Slides (exported as PDF)

#### F-INTG-06: SSO / SAML / LDAP
- Per-tenant SAML 2.0: IdP metadata URL, entity ID, ACS URL
- LDAP: host, port, bind DN, search base, attribute mapping
- JIT provisioning on first SSO login; nightly LDAP sync

#### F-INTG-07: Webhooks & Public REST API
- Admin configures webhook endpoints (URL + HMAC secret)
- Events: `enrollment.created`, `enrollment.completed`, `grade.posted`, `certificate.issued`, `payment.completed`
- HMAC-SHA256 signed (X-Vanguard-Signature header)
- Public REST API with API key auth; Swagger/OpenAPI at `/docs`

---

### Category 11 — Accessibility & UX

#### F-A11Y-01: WCAG 2.1 AA Compliance
- All color combos ≥ 4.5:1 contrast ratio
- All interactive elements Tab-focusable with visible focus ring
- All images: descriptive `alt` text
- All form inputs: associated `<label>` elements
- Error messages via `aria-live="assertive"`
- Skip-to-main-content link on every page

#### F-A11Y-02: Text-to-Speech
- "Listen" button on text lessons (Web Speech API)
- Voice selector, speed control (0.5×, 1×, 1.5×, 2×)
- Pause/resume/stop; highlights current sentence being read

#### F-A11Y-03: Reading Mode
- Distraction-free toggle: hides sidebar, topbar, all chrome
- Centered max-width column; font size control (sm/md/lg/xl)
- Line height control; background toggle (dark / warm dark / dim white)
- Font toggle: sans-serif / serif / monospace / OpenDyslexic

#### F-A11Y-04: Keyboard Navigation
- All modals closable with Escape
- Dropdown menus navigable with Arrow keys
- Quiz: ← → keys between questions
- Video: Space (play/pause), M (mute), F (fullscreen), ← → (seek 10s)
- Full platform usable without a mouse

#### F-A11Y-05: Colorblind Mode
- Settings toggle: Deuteranopia / Protanopia / Tritanopia / Monochromacy
- SVG CSS filters applied platform-wide
- All status indicators: icon + color (never color alone)

---

### Category 12 — Advanced Admin & Ops

#### F-ADMIN-01: Multi-Tenant / White-Label
- Each tenant: name, slug (subdomain), logo, favicon, primary color, custom domain
- Custom domain: CNAME `learn.company.com → vanguard.app`
- Per-tenant: storage quota, user limit, feature flags
- Super Admin: provision, suspend, delete tenants

#### F-ADMIN-02: Audit Logs
- Every write action logged: user ID, action, resource type/ID, old value (JSON diff), new value, IP, timestamp
- Searchable/filterable; CSV export; 1-year retention (configurable)
- Append-only table (tamper-evident)

#### F-ADMIN-03: Semester / Term Management
- Academic terms: name, start/end dates; one active at a time
- Courses linked to terms; auto-archive on term end
- New term rollover: copy course structures (not student data)

#### F-ADMIN-04: Waitlist Management
- Course capacity setting; overflow → FIFO waitlist
- On student drop: waitlist position 1 auto-notified + 48h enrollment window
- Admin manual reorder; CSV export of waitlist

#### F-ADMIN-05: Department Hierarchy
- Departments with nested sub-departments; department head user
- Courses scoped to department; analytics filtered by department
- User-department membership table

#### F-ADMIN-06: Compliance Tracking
- Admin marks courses as "mandatory" for user groups/departments
- Deadline: fixed date or "within N days of hire"
- Compliance report: % completed by department/role
- Non-compliant users auto-emailed; export for HR/accreditation

#### F-ADMIN-07: Bulk Operations
- Bulk user import via CSV (name, email, role, department)
- Bulk enrollment: CSV (user_email, course_slug)
- Bulk grade import: CSV (student_email, assignment_id, score)
- Bulk email to filtered user segment (announcement)

---

### Category 13 — Certificates & Gamification

#### F-GAM-01: Certificates
- Auto-generated PDF on course completion (all required modules + passing grade)
- ReportLab template: student name (Clash Display font embed), course, date, instructor, verification UUID
- Public verify: `/verify/{code}` — no login required
- Download from Achievements page; LinkedIn share button

#### F-GAM-02: Badges
- Admin defines: name, description, icon (SVG), criteria JSON
- Criteria types: complete N courses / quiz perfect score / N-day streak / first lesson / submit early / N forum accepted answers
- Awarded automatically by background job (nightly + event-triggered)
- Displayed on student profile (public)

#### F-GAM-03: Points & Leaderboard
- Points: lesson complete (10) · quiz pass (25) · quiz perfect (50) · assignment submit (20) · forum accepted answer (30) · daily login (5) · streak milestone (100)
- Global + per-course leaderboard; weekly/monthly/all-time periods
- Student can opt out of public leaderboard (points tracked privately)

#### F-GAM-04: Learning Streaks
- Streak increments if student completes ≥ 1 lesson per day
- Resets at midnight (user's timezone)
- Freeze token: 1 earned every 30 days; skips 1 day without reset
- Milestones: 7d / 30d / 100d → badge + bonus points

---

### Category 14 — Communication

#### F-COMM-01: Announcements
- Admin/Instructor posts to: all users / course-specific / department-specific
- Rich text + attachment; email notification to recipients; pinnable

#### F-COMM-02: Discussion Forums
- Per-course forum; thread: title, content (rich text + KaTeX + code blocks + image embeds), tags
- Replies nested up to 2 levels; upvote threads and replies
- "Best Answer" marking by instructor/original poster
- Inline lesson citation (cite specific lesson)

#### F-COMM-03: Direct Messaging
- 1-on-1 real-time (WebSocket or polling fallback)
- Read receipts; file attachments (images, PDF, up to 10MB)
- Message search within conversation; block/report user

#### F-COMM-04: Notifications
- In-app bell with unread count
- Events: new grade, deadline approaching (48h/24h/1h), new message, announcement, badge earned, live session starting, peer review assigned, mentorship match
- Per-event toggles: in-app / email / push
- Mark all as read

---

### Category 15 — Analytics & Reports

#### F-ANALYTICS-01: Admin Dashboard KPIs
- Total active students, enrolled this month, avg completion rate, total revenue this month
- Charts: enrollment trend (30d), revenue trend, top courses by enrollment, completion rate by category
- At-risk student count with full list link

#### F-ANALYTICS-02: Course Analytics (Instructor)
- Enrollment count, completion %, avg quiz score, avg time-to-complete, drop-off lesson
- Per-lesson: avg watch time, completion rate, note count
- Per-student: progress %, last active, grade, risk flag

#### F-ANALYTICS-03: Student Dashboard
- Active courses with progress bars; upcoming deadlines (7 days); recent grades
- Current streak + points + rank; AI course recommendations; study time this week

#### F-ANALYTICS-04: Reports & Export
- Enrollment, Grade, Completion, Compliance, Revenue, Audit Log reports
- CSV or PDF export; scheduled reports (email every Monday at 8am)

---

### Category 16 — Mobile-Specific Features

#### F-MOBILE-01: Offline Mode
- Download course content (lessons, quizzes) to IndexedDB/Cache API
- Quiz attempts cached locally; synced when back online
- Download size estimate; "Downloaded" badge on course card

#### F-MOBILE-02: Push Notifications
- PWA: Web Push API (service worker)
- Native: FCM (Firebase Cloud Messaging)
- Same events as in-app; deep link opens specific lesson

#### F-MOBILE-03: Video Player (Mobile)
- Video.js dark skin; speed 0.5×–2×
- Picture-in-picture; bookmark moments; quality selector (HLS); CC toggle

#### F-MOBILE-04: Dark Mode
- System-aware (OS preference) with manual override in settings

---

### Category 17 — Advanced Admin: Semester & Compliance

*(Covered in Category 12 — F-ADMIN-03 through F-ADMIN-07 with full detail)*

---

### Category 18 — Developer & API Features

#### F-DEV-01: Public REST API
- API key authentication (Bearer token)
- Scoped permissions per key (e.g., `read:courses`, `write:enrollments`)
- Swagger/OpenAPI docs at `/docs`; ReDoc at `/redoc`

#### F-DEV-02: Webhook System
- HMAC-SHA256 signed payloads (X-Vanguard-Signature header)
- Retry logic: exponential backoff, up to 5 attempts
- Delivery log with status codes, response bodies, timestamps

#### F-DEV-03: Health & Monitoring
- `GET /health` → `{status, db, ai, storage}` (no auth)
- Sentry SDK integration for error tracking
- Structured logging via Vercel's built-in log drains

---

## 9. Database Schema

> **Implementation Note — Supabase:** All 75+ tables below are created directly in the Supabase dashboard or via SQL migration files (`supabase/migrations/`). There are no SQLAlchemy models. Every table must have a **Row-Level Security (RLS) policy** enabled — this replaces manual permission checks that would otherwise live in server-side route handlers. Multi-tenant isolation via `tenant_id` is enforced at the database level through RLS policies, not middleware. Google OAuth is configured as a toggle in the Supabase Auth dashboard (no custom OAuth code required). The `refresh_tokens` and `password_resets` tables below are managed by Supabase Auth internally and are shown for schema completeness.

### 9.1 Multi-Tenancy & Auth

```sql
CREATE TABLE tenants (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    name            TEXT NOT NULL,
    slug            TEXT NOT NULL UNIQUE,
    custom_domain   TEXT UNIQUE,
    logo_url        TEXT,
    favicon_url     TEXT,
    primary_color   TEXT DEFAULT '#c4ff00',
    status          TEXT DEFAULT 'active' CHECK(status IN ('active','suspended','deleted')),
    storage_quota_mb INTEGER DEFAULT 10240,
    max_users       INTEGER DEFAULT 500,
    feature_flags   TEXT DEFAULT '{}',
    saml_config     TEXT DEFAULT '{}',
    ldap_config     TEXT DEFAULT '{}',
    stripe_account_id TEXT,
    created_at      TEXT DEFAULT (datetime('now')),
    updated_at      TEXT DEFAULT (datetime('now'))
);

CREATE TABLE users (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id       TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    email           TEXT NOT NULL,
    password_hash   TEXT,
    name            TEXT NOT NULL,
    avatar_url      TEXT,
    bio             TEXT,
    role            TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('super_admin','admin','instructor','student')),
    provider        TEXT DEFAULT 'email' CHECK(provider IN ('email','google','saml','ldap')),
    provider_id     TEXT,
    timezone        TEXT DEFAULT 'UTC',
    language        TEXT DEFAULT 'en',
    is_active       BOOLEAN DEFAULT TRUE,
    is_verified     BOOLEAN DEFAULT FALSE,
    last_login_at   TEXT,
    colorblind_mode TEXT DEFAULT 'none' CHECK(colorblind_mode IN ('none','deuteranopia','protanopia','tritanopia','monochromacy')),
    font_size       TEXT DEFAULT 'md' CHECK(font_size IN ('sm','md','lg','xl')),
    notification_prefs TEXT DEFAULT '{}',
    fcm_token       TEXT,
    career_goals    TEXT,
    skills          TEXT DEFAULT '[]',
    mentorship_role TEXT CHECK(mentorship_role IN ('mentor','mentee','both',NULL)),
    created_at      TEXT DEFAULT (datetime('now')),
    updated_at      TEXT DEFAULT (datetime('now')),
    UNIQUE(tenant_id, email)
);

CREATE TABLE refresh_tokens (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash  TEXT NOT NULL UNIQUE,
    expires_at  TEXT NOT NULL,
    revoked_at  TEXT,
    ip_address  TEXT,
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE password_resets (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    otp_hash    TEXT NOT NULL,
    expires_at  TEXT NOT NULL,
    used        BOOLEAN DEFAULT FALSE,
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE password_history (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    password_hash TEXT NOT NULL,
    created_at    TEXT DEFAULT (datetime('now'))
);

CREATE TABLE departments (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id     TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name          TEXT NOT NULL,
    parent_id     TEXT REFERENCES departments(id),
    head_user_id  TEXT REFERENCES users(id),
    created_at    TEXT DEFAULT (datetime('now'))
);

CREATE TABLE user_departments (
    user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    department_id TEXT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    PRIMARY KEY(user_id, department_id)
);

CREATE TABLE audit_logs (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id     TEXT NOT NULL REFERENCES tenants(id),
    user_id       TEXT REFERENCES users(id),
    action        TEXT NOT NULL,
    resource_type TEXT NOT NULL,
    resource_id   TEXT,
    old_value     TEXT,
    new_value     TEXT,
    ip_address    TEXT,
    user_agent    TEXT,
    created_at    TEXT DEFAULT (datetime('now'))
);
```

### 9.2 Course Management

```sql
CREATE TABLE categories (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id   TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    slug        TEXT NOT NULL,
    parent_id   TEXT REFERENCES categories(id),
    icon        TEXT,
    sort_order  INTEGER DEFAULT 0
);

CREATE TABLE academic_terms (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id   TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    start_date  TEXT NOT NULL,
    end_date    TEXT NOT NULL,
    is_active   BOOLEAN DEFAULT FALSE,
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE courses (
    id                TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id         TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    instructor_id     TEXT NOT NULL REFERENCES users(id),
    term_id           TEXT REFERENCES academic_terms(id),
    category_id       TEXT REFERENCES categories(id),
    department_id     TEXT REFERENCES departments(id),
    title             TEXT NOT NULL,
    slug              TEXT NOT NULL,
    description       TEXT,
    thumbnail_url     TEXT,
    tags              TEXT DEFAULT '[]',
    difficulty        TEXT DEFAULT 'beginner' CHECK(difficulty IN ('beginner','intermediate','advanced')),
    language          TEXT DEFAULT 'en',
    estimated_hours   REAL DEFAULT 0,
    status            TEXT DEFAULT 'draft' CHECK(status IN ('draft','review','published','archived')),
    visibility        TEXT DEFAULT 'public' CHECK(visibility IN ('public','unlisted','private')),
    pricing_type      TEXT DEFAULT 'free' CHECK(pricing_type IN ('free','one_time','subscription','bundle')),
    price             REAL DEFAULT 0,
    currency          TEXT DEFAULT 'USD',
    max_students      INTEGER,
    is_self_paced     BOOLEAN DEFAULT TRUE,
    start_date        TEXT,
    end_date          TEXT,
    passing_grade     REAL DEFAULT 70,
    rating_avg        REAL DEFAULT 0,
    rating_count      INTEGER DEFAULT 0,
    enrollment_count  INTEGER DEFAULT 0,
    created_at        TEXT DEFAULT (datetime('now')),
    updated_at        TEXT DEFAULT (datetime('now')),
    published_at      TEXT,
    UNIQUE(tenant_id, slug)
);

CREATE TABLE modules (
    id                      TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id               TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title                   TEXT NOT NULL,
    description             TEXT,
    sort_order              INTEGER NOT NULL DEFAULT 0,
    is_required             BOOLEAN DEFAULT TRUE,
    unlock_after_module_id  TEXT REFERENCES modules(id),
    created_at              TEXT DEFAULT (datetime('now'))
);

CREATE TABLE lessons (
    id                       TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    module_id                TEXT NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
    title                    TEXT NOT NULL,
    type                     TEXT NOT NULL CHECK(type IN ('video','text','pdf','code','math','scorm','simulation','quiz','assignment')),
    content_url              TEXT,
    content_text             TEXT,
    content_code             TEXT,
    code_language            TEXT,
    code_tests               TEXT DEFAULT '[]',
    video_duration_seconds   INTEGER,
    is_preview               BOOLEAN DEFAULT FALSE,
    sort_order               INTEGER NOT NULL DEFAULT 0,
    min_watch_pct            INTEGER DEFAULT 80,
    scorm_manifest           TEXT DEFAULT '{}',
    simulation_url           TEXT,
    created_at               TEXT DEFAULT (datetime('now')),
    updated_at               TEXT DEFAULT (datetime('now'))
);

CREATE TABLE content_translations (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    resource_type   TEXT NOT NULL,
    resource_id     TEXT NOT NULL,
    language        TEXT NOT NULL,
    translated_data TEXT NOT NULL,
    translated_by   TEXT REFERENCES users(id),
    created_at      TEXT DEFAULT (datetime('now')),
    UNIQUE(resource_type, resource_id, language)
);

CREATE TABLE video_captions (
    id               TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id        TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    language         TEXT NOT NULL,
    vtt_url          TEXT NOT NULL,
    vtt_text         TEXT,
    is_auto_generated BOOLEAN DEFAULT FALSE,
    created_at       TEXT DEFAULT (datetime('now')),
    UNIQUE(lesson_id, language)
);

CREATE TABLE scorm_packages (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id    TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    package_path TEXT NOT NULL,
    version      TEXT DEFAULT '1.2' CHECK(version IN ('1.2','2004')),
    manifest     TEXT NOT NULL,
    entry_point  TEXT NOT NULL
);

CREATE TABLE enrollments (
    id                      TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id                 TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id               TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    payment_id              TEXT REFERENCES payments(id),
    status                  TEXT DEFAULT 'active' CHECK(status IN ('active','completed','dropped','waitlisted')),
    enrolled_at             TEXT DEFAULT (datetime('now')),
    completed_at            TEXT,
    last_accessed_at        TEXT,
    google_calendar_event_id TEXT,
    UNIQUE(user_id, course_id)
);

CREATE TABLE waitlists (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id   TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    position    INTEGER NOT NULL,
    joined_at   TEXT DEFAULT (datetime('now')),
    notified_at TEXT,
    enrolled_at TEXT,
    UNIQUE(course_id, user_id)
);

CREATE TABLE lesson_progress (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id    TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    is_completed BOOLEAN DEFAULT FALSE,
    completed_at TEXT,
    watch_seconds INTEGER DEFAULT 0,
    watch_pct    REAL DEFAULT 0,
    last_code    TEXT,
    created_at   TEXT DEFAULT (datetime('now')),
    updated_at   TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, lesson_id)
);

CREATE TABLE course_progress (
    id                TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id           TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id         TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    lessons_completed INTEGER DEFAULT 0,
    lessons_total     INTEGER DEFAULT 0,
    percent_complete  REAL DEFAULT 0,
    last_lesson_id    TEXT REFERENCES lessons(id),
    last_accessed_at  TEXT,
    UNIQUE(user_id, course_id)
);

CREATE TABLE lesson_notes (
    id                      TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id                 TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id               TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    content                 TEXT NOT NULL,
    video_timestamp_seconds INTEGER,
    highlight_range         TEXT,
    created_at              TEXT DEFAULT (datetime('now')),
    updated_at              TEXT DEFAULT (datetime('now'))
);

CREATE TABLE course_ratings (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id    TEXT NOT NULL REFERENCES users(id),
    course_id  TEXT NOT NULL REFERENCES courses(id),
    rating     INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    review     TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, course_id)
);
```

### 9.3 Assessments & Grading

```sql
CREATE TABLE question_banks (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id   TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    course_id   TEXT REFERENCES courses(id),
    name        TEXT NOT NULL,
    description TEXT,
    created_by  TEXT REFERENCES users(id),
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE questions (
    id                TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    bank_id           TEXT NOT NULL REFERENCES question_banks(id) ON DELETE CASCADE,
    type              TEXT NOT NULL CHECK(type IN ('mcq_single','mcq_multi','true_false','short_answer','essay','fill_blank','matching','ordering')),
    content           TEXT NOT NULL,
    options           TEXT DEFAULT '[]',
    correct_answer    TEXT,
    match_pairs       TEXT DEFAULT '[]',
    explanation       TEXT,
    points            REAL DEFAULT 1,
    difficulty        TEXT DEFAULT 'medium' CHECK(difficulty IN ('easy','medium','hard')),
    topic_tags        TEXT DEFAULT '[]',
    estimated_seconds INTEGER DEFAULT 60,
    created_by        TEXT REFERENCES users(id),
    created_at        TEXT DEFAULT (datetime('now'))
);

CREATE TABLE quizzes (
    id                    TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id             TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    lesson_id             TEXT REFERENCES lessons(id),
    module_id             TEXT REFERENCES modules(id),
    title                 TEXT NOT NULL,
    description           TEXT,
    time_limit_minutes    INTEGER,
    passing_score_pct     REAL DEFAULT 70,
    max_attempts          INTEGER,
    randomize_questions   BOOLEAN DEFAULT TRUE,
    randomize_options     BOOLEAN DEFAULT TRUE,
    question_draw_count   INTEGER,
    show_answers          TEXT DEFAULT 'after_deadline' CHECK(show_answers IN ('immediate','after_deadline','never')),
    proctoring_enabled    BOOLEAN DEFAULT FALSE,
    is_published          BOOLEAN DEFAULT FALSE,
    available_from        TEXT,
    available_until       TEXT,
    created_by            TEXT REFERENCES users(id),
    created_at            TEXT DEFAULT (datetime('now')),
    updated_at            TEXT DEFAULT (datetime('now'))
);

CREATE TABLE quiz_questions (
    quiz_id         TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question_id     TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    sort_order      INTEGER DEFAULT 0,
    points_override REAL,
    PRIMARY KEY(quiz_id, question_id)
);

CREATE TABLE quiz_attempts (
    id                 TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    quiz_id            TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    user_id            TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    attempt_number     INTEGER NOT NULL DEFAULT 1,
    status             TEXT DEFAULT 'in_progress' CHECK(status IN ('in_progress','submitted','graded','flagged')),
    started_at         TEXT DEFAULT (datetime('now')),
    submitted_at       TEXT,
    answers            TEXT DEFAULT '{}',
    score              REAL,
    max_score          REAL,
    score_pct          REAL,
    passed             BOOLEAN,
    time_taken_seconds INTEGER,
    tab_switches       INTEGER DEFAULT 0,
    proctoring_data    TEXT DEFAULT '{}',
    ai_grading_data    TEXT DEFAULT '{}',
    created_at         TEXT DEFAULT (datetime('now'))
);

CREATE TABLE assignments (
    id                       TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id                TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    module_id                TEXT REFERENCES modules(id),
    lesson_id                TEXT REFERENCES lessons(id),
    title                    TEXT NOT NULL,
    description              TEXT,
    submission_types         TEXT DEFAULT '["file","text"]',
    allowed_file_types       TEXT DEFAULT '["pdf","zip","png","jpg"]',
    max_file_size_mb         REAL DEFAULT 50,
    due_date                 TEXT,
    grace_period_hours       INTEGER DEFAULT 0,
    late_penalty_pct_per_day REAL DEFAULT 0,
    max_score                REAL DEFAULT 100,
    rubric_id                TEXT REFERENCES rubrics(id),
    peer_review_enabled      BOOLEAN DEFAULT FALSE,
    peer_review_count        INTEGER DEFAULT 2,
    peer_review_weight       REAL DEFAULT 0,
    group_size               INTEGER DEFAULT 1,
    ai_grading_enabled       BOOLEAN DEFAULT FALSE,
    plagiarism_check_enabled BOOLEAN DEFAULT FALSE,
    plagiarism_threshold     REAL DEFAULT 30,
    is_published             BOOLEAN DEFAULT FALSE,
    created_by               TEXT REFERENCES users(id),
    created_at               TEXT DEFAULT (datetime('now')),
    updated_at               TEXT DEFAULT (datetime('now'))
);

CREATE TABLE rubrics (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id  TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    criteria   TEXT NOT NULL,
    created_by TEXT REFERENCES users(id),
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE submissions (
    id                  TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    assignment_id       TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
    user_id             TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    group_id            TEXT,
    submitted_at        TEXT DEFAULT (datetime('now')),
    is_late             BOOLEAN DEFAULT FALSE,
    late_days           INTEGER DEFAULT 0,
    file_urls           TEXT DEFAULT '[]',
    text_content        TEXT,
    submission_url      TEXT,
    score               REAL,
    max_score           REAL,
    late_penalty        REAL DEFAULT 0,
    final_score         REAL,
    feedback            TEXT,
    rubric_scores       TEXT DEFAULT '{}',
    graded_by           TEXT REFERENCES users(id),
    graded_at           TEXT,
    ai_score            REAL,
    ai_feedback         TEXT,
    ai_confidence       REAL,
    ai_accepted         BOOLEAN,
    plagiarism_pct      REAL,
    plagiarism_report   TEXT DEFAULT '{}',
    status              TEXT DEFAULT 'submitted' CHECK(status IN ('draft','submitted','graded','returned')),
    UNIQUE(assignment_id, user_id)
);

CREATE TABLE peer_reviews (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    submission_id TEXT NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
    reviewer_id   TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score         REAL,
    feedback      TEXT,
    rubric_scores TEXT DEFAULT '{}',
    submitted_at  TEXT,
    is_discarded  BOOLEAN DEFAULT FALSE,
    UNIQUE(submission_id, reviewer_id)
);

CREATE TABLE grades (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id         TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id       TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    assignment_id   TEXT REFERENCES assignments(id),
    quiz_attempt_id TEXT REFERENCES quiz_attempts(id),
    score           REAL NOT NULL,
    max_score       REAL NOT NULL,
    weight          REAL DEFAULT 1,
    type            TEXT NOT NULL CHECK(type IN ('quiz','assignment','peer_review','participation')),
    created_at      TEXT DEFAULT (datetime('now'))
);

CREATE TABLE grade_settings (
    course_id         TEXT PRIMARY KEY REFERENCES courses(id) ON DELETE CASCADE,
    passing_threshold REAL DEFAULT 70,
    grade_weights     TEXT DEFAULT '{"quiz":0.4,"assignment":0.5,"participation":0.1}',
    grade_scale       TEXT DEFAULT '{"A":90,"B":80,"C":70,"D":60}'
);

CREATE TABLE extensions (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id         TEXT NOT NULL REFERENCES users(id),
    assignment_id   TEXT REFERENCES assignments(id),
    quiz_id         TEXT REFERENCES quizzes(id),
    new_due_date    TEXT,
    extra_attempts  INTEGER DEFAULT 0,
    reason          TEXT,
    granted_by      TEXT REFERENCES users(id),
    granted_at      TEXT DEFAULT (datetime('now'))
);
```

### 9.4 Live Learning

```sql
CREATE TABLE live_sessions (
    id                    TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id             TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    instructor_id         TEXT NOT NULL REFERENCES users(id),
    title                 TEXT NOT NULL,
    description           TEXT,
    scheduled_at          TEXT NOT NULL,
    duration_minutes      INTEGER DEFAULT 60,
    provider              TEXT DEFAULT 'zoom' CHECK(provider IN ('zoom','meet','jitsi')),
    provider_meeting_id   TEXT,
    meeting_url           TEXT,
    password              TEXT,
    recording_url         TEXT,
    recording_lesson_id   TEXT REFERENCES lessons(id),
    status                TEXT DEFAULT 'scheduled' CHECK(status IN ('scheduled','live','ended','cancelled')),
    whiteboard_data       TEXT DEFAULT '{}',
    max_participants      INTEGER,
    created_at            TEXT DEFAULT (datetime('now')),
    updated_at            TEXT DEFAULT (datetime('now'))
);

CREATE TABLE session_attendees (
    id               TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    session_id       TEXT NOT NULL REFERENCES live_sessions(id) ON DELETE CASCADE,
    user_id          TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    joined_at        TEXT,
    left_at          TEXT,
    duration_minutes INTEGER,
    UNIQUE(session_id, user_id)
);

CREATE TABLE office_hours (
    id                     TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    instructor_id          TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id              TEXT REFERENCES courses(id),
    title                  TEXT DEFAULT 'Office Hours',
    recurrence             TEXT DEFAULT 'none' CHECK(recurrence IN ('none','weekly','biweekly')),
    day_of_week            INTEGER,
    time_of_day            TEXT,
    slot_duration_minutes  INTEGER DEFAULT 30,
    available_from         TEXT,
    available_until        TEXT,
    created_at             TEXT DEFAULT (datetime('now'))
);

CREATE TABLE office_hour_bookings (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    office_hour_id TEXT NOT NULL REFERENCES office_hours(id) ON DELETE CASCADE,
    student_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    slot_start     TEXT NOT NULL,
    slot_end       TEXT NOT NULL,
    meeting_url    TEXT,
    topic          TEXT,
    status         TEXT DEFAULT 'confirmed' CHECK(status IN ('confirmed','cancelled','completed')),
    cancelled_by   TEXT REFERENCES users(id),
    cancelled_at   TEXT,
    created_at     TEXT DEFAULT (datetime('now'))
);

CREATE TABLE live_polls (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    session_id TEXT NOT NULL REFERENCES live_sessions(id) ON DELETE CASCADE,
    question   TEXT NOT NULL,
    type       TEXT DEFAULT 'multiple_choice' CHECK(type IN ('multiple_choice','word_cloud','rating')),
    options    TEXT DEFAULT '[]',
    is_active  BOOLEAN DEFAULT FALSE,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE poll_responses (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    poll_id    TEXT NOT NULL REFERENCES live_polls(id) ON DELETE CASCADE,
    user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    answer     TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    UNIQUE(poll_id, user_id)
);
```

### 9.5 AI Features

```sql
CREATE TABLE ai_conversations (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id   TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    lesson_id   TEXT REFERENCES lessons(id),
    messages    TEXT DEFAULT '[]',
    token_count INTEGER DEFAULT 0,
    created_at  TEXT DEFAULT (datetime('now')),
    updated_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE ai_summaries (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id      TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE UNIQUE,
    summary_text   TEXT NOT NULL,
    model_used     TEXT DEFAULT 'claude-sonnet-4-6',
    generated_at   TEXT DEFAULT (datetime('now')),
    invalidated_at TEXT
);

CREATE TABLE ai_learning_paths (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id         TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id       TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    recommendations TEXT NOT NULL,
    generated_at    TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, course_id)
);

CREATE TABLE at_risk_flags (
    id                 TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id            TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id          TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    risk_score         REAL NOT NULL,
    risk_level         TEXT NOT NULL CHECK(risk_level IN ('low','medium','high')),
    reasons            TEXT NOT NULL,
    intervention_sent  BOOLEAN DEFAULT FALSE,
    resolved_at        TEXT,
    flagged_at         TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, course_id)
);

CREATE TABLE content_embeddings (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    resource_type TEXT NOT NULL,
    resource_id   TEXT NOT NULL,
    embedding     TEXT NOT NULL,
    content_hash  TEXT NOT NULL,
    created_at    TEXT DEFAULT (datetime('now')),
    UNIQUE(resource_type, resource_id)
);

CREATE TABLE ai_generated_questions (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id   TEXT NOT NULL REFERENCES lessons(id),
    questions   TEXT NOT NULL,
    status      TEXT DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
    reviewed_by TEXT REFERENCES users(id),
    reviewed_at TEXT,
    generated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE ai_course_recommendations (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id      TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    course_ids   TEXT NOT NULL,
    generated_at TEXT DEFAULT (datetime('now'))
);
```

### 9.6 Social & Collaboration

```sql
CREATE TABLE study_groups (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id   TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    description TEXT,
    created_by  TEXT NOT NULL REFERENCES users(id),
    is_private  BOOLEAN DEFAULT FALSE,
    max_members INTEGER DEFAULT 10,
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE study_group_members (
    group_id  TEXT NOT NULL REFERENCES study_groups(id) ON DELETE CASCADE,
    user_id   TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role      TEXT DEFAULT 'member' CHECK(role IN ('owner','admin','member')),
    joined_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY(group_id, user_id)
);

CREATE TABLE study_group_messages (
    id        TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    group_id  TEXT NOT NULL REFERENCES study_groups(id) ON DELETE CASCADE,
    sender_id TEXT NOT NULL REFERENCES users(id),
    content   TEXT NOT NULL,
    file_url  TEXT,
    sent_at   TEXT DEFAULT (datetime('now'))
);

CREATE TABLE collaborative_notes (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id      TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE UNIQUE,
    content        TEXT DEFAULT '',
    last_edited_by TEXT REFERENCES users(id),
    last_edited_at TEXT DEFAULT (datetime('now')),
    version        INTEGER DEFAULT 1
);

CREATE TABLE collab_note_participants (
    note_id   TEXT NOT NULL REFERENCES collaborative_notes(id),
    user_id   TEXT NOT NULL REFERENCES users(id),
    joined_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY(note_id, user_id)
);

CREATE TABLE mentorship_pairs (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    mentor_id   TEXT NOT NULL REFERENCES users(id),
    mentee_id   TEXT NOT NULL REFERENCES users(id),
    course_id   TEXT REFERENCES courses(id),
    matched_by  TEXT DEFAULT 'ai' CHECK(matched_by IN ('ai','admin','self')),
    status      TEXT DEFAULT 'pending' CHECK(status IN ('pending','active','ended')),
    matched_at  TEXT DEFAULT (datetime('now')),
    accepted_at TEXT,
    ended_at    TEXT,
    UNIQUE(mentor_id, mentee_id)
);

CREATE TABLE activity_feed (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id  TEXT NOT NULL REFERENCES tenants(id),
    user_id    TEXT NOT NULL REFERENCES users(id),
    type       TEXT NOT NULL,
    data       TEXT DEFAULT '{}',
    is_public  BOOLEAN DEFAULT TRUE,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE feed_reactions (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    feed_item_id TEXT NOT NULL REFERENCES activity_feed(id) ON DELETE CASCADE,
    user_id      TEXT NOT NULL REFERENCES users(id),
    type         TEXT DEFAULT 'like' CHECK(type IN ('like','fire','clap')),
    created_at   TEXT DEFAULT (datetime('now')),
    UNIQUE(feed_item_id, user_id)
);
```

### 9.7 Communication

```sql
CREATE TABLE announcements (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    author_id     TEXT NOT NULL REFERENCES users(id),
    tenant_id     TEXT NOT NULL REFERENCES tenants(id),
    course_id     TEXT REFERENCES courses(id),
    department_id TEXT REFERENCES departments(id),
    title         TEXT NOT NULL,
    content       TEXT NOT NULL,
    attachment_url TEXT,
    is_pinned     BOOLEAN DEFAULT FALSE,
    published_at  TEXT DEFAULT (datetime('now')),
    expires_at    TEXT
);

CREATE TABLE forum_threads (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id   TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    lesson_id   TEXT REFERENCES lessons(id),
    author_id   TEXT NOT NULL REFERENCES users(id),
    title       TEXT NOT NULL,
    content     TEXT NOT NULL,
    tags        TEXT DEFAULT '[]',
    vote_count  INTEGER DEFAULT 0,
    reply_count INTEGER DEFAULT 0,
    is_pinned   BOOLEAN DEFAULT FALSE,
    is_closed   BOOLEAN DEFAULT FALSE,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at  TEXT DEFAULT (datetime('now')),
    updated_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE forum_replies (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    thread_id    TEXT NOT NULL REFERENCES forum_threads(id) ON DELETE CASCADE,
    parent_id    TEXT REFERENCES forum_replies(id),
    author_id    TEXT NOT NULL REFERENCES users(id),
    content      TEXT NOT NULL,
    vote_count   INTEGER DEFAULT 0,
    is_accepted  BOOLEAN DEFAULT FALSE,
    ai_generated BOOLEAN DEFAULT FALSE,
    created_at   TEXT DEFAULT (datetime('now')),
    updated_at   TEXT DEFAULT (datetime('now'))
);

CREATE TABLE forum_votes (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id       TEXT NOT NULL REFERENCES users(id),
    resource_type TEXT NOT NULL CHECK(resource_type IN ('thread','reply')),
    resource_id   TEXT NOT NULL,
    value         INTEGER NOT NULL CHECK(value IN (1,-1)),
    created_at    TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, resource_type, resource_id)
);

CREATE TABLE messages (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    sender_id    TEXT NOT NULL REFERENCES users(id),
    recipient_id TEXT NOT NULL REFERENCES users(id),
    content      TEXT NOT NULL,
    file_url     TEXT,
    file_name    TEXT,
    is_read      BOOLEAN DEFAULT FALSE,
    read_at      TEXT,
    sent_at      TEXT DEFAULT (datetime('now'))
);

CREATE TABLE message_blocks (
    blocker_id TEXT NOT NULL REFERENCES users(id),
    blocked_id TEXT NOT NULL REFERENCES users(id),
    blocked_at TEXT DEFAULT (datetime('now')),
    PRIMARY KEY(blocker_id, blocked_id)
);

CREATE TABLE notifications (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type       TEXT NOT NULL,
    title      TEXT NOT NULL,
    body       TEXT,
    data       TEXT DEFAULT '{}',
    is_read    BOOLEAN DEFAULT FALSE,
    read_at    TEXT,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE lesson_qa (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    lesson_id    TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    author_id    TEXT NOT NULL REFERENCES users(id),
    question     TEXT NOT NULL,
    vote_count   INTEGER DEFAULT 0,
    answer_count INTEGER DEFAULT 0,
    is_resolved  BOOLEAN DEFAULT FALSE,
    created_at   TEXT DEFAULT (datetime('now'))
);

CREATE TABLE lesson_qa_answers (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    question_id TEXT NOT NULL REFERENCES lesson_qa(id) ON DELETE CASCADE,
    author_id   TEXT NOT NULL REFERENCES users(id),
    content     TEXT NOT NULL,
    vote_count  INTEGER DEFAULT 0,
    is_accepted BOOLEAN DEFAULT FALSE,
    ai_generated BOOLEAN DEFAULT FALSE,
    created_at  TEXT DEFAULT (datetime('now'))
);
```

### 9.8 Certificates & Gamification

```sql
CREATE TABLE certificates (
    id                TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id           TEXT NOT NULL REFERENCES users(id),
    course_id         TEXT NOT NULL REFERENCES courses(id),
    issued_at         TEXT DEFAULT (datetime('now')),
    certificate_url   TEXT,
    verification_code TEXT NOT NULL UNIQUE,
    UNIQUE(user_id, course_id)
);

CREATE TABLE badges (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id      TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name           TEXT NOT NULL,
    description    TEXT,
    icon_svg       TEXT,
    criteria_type  TEXT NOT NULL,
    criteria_value INTEGER NOT NULL,
    points_reward  INTEGER DEFAULT 0,
    created_at     TEXT DEFAULT (datetime('now'))
);

CREATE TABLE user_badges (
    id        TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id   TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_id  TEXT NOT NULL REFERENCES badges(id),
    earned_at TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, badge_id)
);

CREATE TABLE points_ledger (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id        TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tenant_id      TEXT NOT NULL REFERENCES tenants(id),
    points         INTEGER NOT NULL,
    reason         TEXT NOT NULL,
    reference_type TEXT,
    reference_id   TEXT,
    created_at     TEXT DEFAULT (datetime('now'))
);

CREATE TABLE leaderboard (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id      TEXT NOT NULL REFERENCES users(id),
    tenant_id    TEXT NOT NULL REFERENCES tenants(id),
    course_id    TEXT REFERENCES courses(id),
    period       TEXT NOT NULL CHECK(period IN ('weekly','monthly','alltime')),
    total_points INTEGER DEFAULT 0,
    rank         INTEGER,
    is_public    BOOLEAN DEFAULT TRUE,
    updated_at   TEXT DEFAULT (datetime('now')),
    UNIQUE(user_id, tenant_id, course_id, period)
);

CREATE TABLE streaks (
    id                 TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id            TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    current_streak     INTEGER DEFAULT 0,
    longest_streak     INTEGER DEFAULT 0,
    last_activity_date TEXT,
    freeze_tokens      INTEGER DEFAULT 0,
    freeze_used_dates  TEXT DEFAULT '[]',
    updated_at         TEXT DEFAULT (datetime('now'))
);
```

### 9.9 Payments & Monetization

```sql
CREATE TABLE pricing_plans (
    id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    course_id       TEXT REFERENCES courses(id),
    name            TEXT NOT NULL,
    type            TEXT NOT NULL CHECK(type IN ('free','one_time','subscription','bundle')),
    amount          REAL NOT NULL DEFAULT 0,
    currency        TEXT DEFAULT 'USD',
    interval        TEXT CHECK(interval IN ('monthly','annual')),
    stripe_price_id TEXT,
    features        TEXT DEFAULT '[]',
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TEXT DEFAULT (datetime('now'))
);

CREATE TABLE coupons (
    id               TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id        TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    code             TEXT NOT NULL,
    discount_type    TEXT NOT NULL CHECK(discount_type IN ('percent','flat')),
    discount_value   REAL NOT NULL,
    max_uses         INTEGER,
    uses_count       INTEGER DEFAULT 0,
    per_user_limit   INTEGER DEFAULT 1,
    expires_at       TEXT,
    course_ids       TEXT DEFAULT '[]',
    category_ids     TEXT DEFAULT '[]',
    stripe_coupon_id TEXT,
    is_active        BOOLEAN DEFAULT TRUE,
    created_at       TEXT DEFAULT (datetime('now')),
    UNIQUE(tenant_id, code)
);

CREATE TABLE coupon_uses (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    coupon_id  TEXT NOT NULL REFERENCES coupons(id),
    user_id    TEXT NOT NULL REFERENCES users(id),
    payment_id TEXT,
    used_at    TEXT DEFAULT (datetime('now'))
);

CREATE TABLE payments (
    id                  TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    user_id             TEXT NOT NULL REFERENCES users(id),
    course_id           TEXT REFERENCES courses(id),
    plan_id             TEXT REFERENCES pricing_plans(id),
    coupon_id           TEXT REFERENCES coupons(id),
    amount              REAL NOT NULL,
    discount_amount     REAL DEFAULT 0,
    final_amount        REAL NOT NULL,
    currency            TEXT DEFAULT 'USD',
    status              TEXT DEFAULT 'pending' CHECK(status IN ('pending','succeeded','failed','refunded')),
    provider            TEXT DEFAULT 'stripe' CHECK(provider IN ('stripe','razorpay','manual')),
    provider_payment_id TEXT,
    provider_customer_id TEXT,
    metadata            TEXT DEFAULT '{}',
    created_at          TEXT DEFAULT (datetime('now')),
    updated_at          TEXT DEFAULT (datetime('now'))
);

CREATE TABLE invoices (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    payment_id     TEXT NOT NULL REFERENCES payments(id) ON DELETE CASCADE,
    invoice_number TEXT NOT NULL UNIQUE,
    pdf_url        TEXT,
    issued_at      TEXT DEFAULT (datetime('now')),
    tax_amount     REAL DEFAULT 0,
    tax_rate       REAL DEFAULT 0
);

CREATE TABLE revenue_splits (
    course_id              TEXT PRIMARY KEY REFERENCES courses(id) ON DELETE CASCADE,
    instructor_id          TEXT NOT NULL REFERENCES users(id),
    platform_pct           REAL DEFAULT 30,
    instructor_pct         REAL DEFAULT 70,
    stripe_connect_account TEXT
);

CREATE TABLE payouts (
    id               TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    instructor_id    TEXT NOT NULL REFERENCES users(id),
    amount           REAL NOT NULL,
    currency         TEXT DEFAULT 'USD',
    status           TEXT DEFAULT 'pending' CHECK(status IN ('pending','processing','paid','failed')),
    stripe_payout_id TEXT,
    period_start     TEXT,
    period_end       TEXT,
    created_at       TEXT DEFAULT (datetime('now')),
    paid_at          TEXT
);
```

### 9.10 Integrations & Webhooks

```sql
CREATE TABLE integrations (
    id           TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id    TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    type         TEXT NOT NULL CHECK(type IN ('zoom','google_meet','google_calendar','slack','discord','google_drive','stripe','razorpay','ldap','saml')),
    config       TEXT NOT NULL DEFAULT '{}',
    is_active    BOOLEAN DEFAULT FALSE,
    connected_by TEXT REFERENCES users(id),
    connected_at TEXT,
    UNIQUE(tenant_id, type)
);

CREATE TABLE webhooks (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id  TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    url        TEXT NOT NULL,
    secret     TEXT NOT NULL,
    events     TEXT NOT NULL DEFAULT '[]',
    is_active  BOOLEAN DEFAULT TRUE,
    created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE webhook_deliveries (
    id            TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    webhook_id    TEXT NOT NULL REFERENCES webhooks(id) ON DELETE CASCADE,
    event_type    TEXT NOT NULL,
    payload       TEXT NOT NULL,
    status_code   INTEGER,
    response_body TEXT,
    delivered_at  TEXT,
    attempt_count INTEGER DEFAULT 1,
    next_retry_at TEXT
);

CREATE TABLE api_keys (
    id          TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id   TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id     TEXT REFERENCES users(id),
    key_hash    TEXT NOT NULL UNIQUE,
    name        TEXT NOT NULL,
    scopes      TEXT DEFAULT '[]',
    last_used_at TEXT,
    expires_at  TEXT,
    is_active   BOOLEAN DEFAULT TRUE,
    created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE compliance_requirements (
    id             TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(8)))),
    tenant_id      TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    course_id      TEXT NOT NULL REFERENCES courses(id),
    required_for   TEXT NOT NULL,
    deadline_type  TEXT DEFAULT 'fixed' CHECK(deadline_type IN ('fixed','relative')),
    fixed_deadline TEXT,
    relative_days  INTEGER,
    reminder_days  TEXT DEFAULT '[7,3,1]',
    created_at     TEXT DEFAULT (datetime('now'))
);
```

---

## 10. API Endpoints

> **Implementation Note — Next.js API Routes:** All 130+ endpoints below map to Next.js App Router API Route files under `/app/api/`. For example, `GET /v1/courses` becomes `/app/api/v1/courses/route.ts` exporting a `GET` function. Endpoint URLs remain identical. All Python/FastAPI handler logic (SQLAlchemy queries, bcrypt, JWT) is rewritten in TypeScript using the Supabase JS client (`@supabase/supabase-js`). Auth endpoints (`/auth/login`, `/auth/register`, `/auth/google`, `/auth/refresh`) are **deleted** — Supabase Auth handles them entirely from the frontend via `supabase.auth.signInWithPassword()`, `supabase.auth.signUp()`, and `supabase.auth.signInWithOAuth()`. CORS is configured in `next.config.js`.

**Base URL:** `https://api.vanguard.app/v1`  
**Auth:** `Authorization: Bearer <access_token>`  
**Content-Type:** `application/json`  
**Pagination:** `?page=1&per_page=20` on all list endpoints  

### 10.1 Authentication

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/register` | None | Register new user (multi-step) |
| POST | `/auth/login` | None | Login → tokens |
| POST | `/auth/logout` | Required | Revoke refresh token |
| POST | `/auth/refresh` | Cookie | New access token |
| POST | `/auth/forgot-password` | None | Send OTP to email |
| POST | `/auth/verify-otp` | None | Verify OTP → reset token |
| POST | `/auth/reset-password` | None | Set new password |
| POST | `/auth/verify-email` | None | Verify email with token |
| GET | `/auth/me` | Required | Current user profile |
| PUT | `/auth/me` | Required | Update profile |
| DELETE | `/auth/me` | Required | Delete account (GDPR) |
| POST | `/auth/oauth/google` | None | Google OAuth2 code exchange |
| GET | `/auth/saml/{tenant_slug}/login` | None | Initiate SAML |
| POST | `/auth/saml/{tenant_slug}/callback` | None | SAML assertion handler |

**POST `/auth/register` body:**
```json
{ "name": "Riya Sharma", "email": "riya@example.com", "password": "SecurePass1!", "tenant_slug": "iit-bombay" }
```

**POST `/auth/login` response:**
```json
{ "access_token": "eyJ...", "token_type": "bearer", "expires_in": 900, "user": { "id": "abc123", "name": "Riya Sharma", "email": "riya@example.com", "role": "student", "avatar_url": null } }
```

### 10.2 Users

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/users` | Required | Admin | List users (filtered) |
| GET | `/users/{id}` | Required | Admin/Self | User details |
| PUT | `/users/{id}` | Required | Admin/Self | Update user |
| DELETE | `/users/{id}` | Required | Admin | Deactivate user |
| POST | `/users/bulk-import` | Required | Admin | CSV bulk import |
| GET | `/users/{id}/courses` | Required | Admin/Self | Enrollments |
| GET | `/users/{id}/grades` | Required | Admin/Self | All grades |
| GET | `/users/{id}/badges` | Required | Any | Earned badges |
| GET | `/users/{id}/certificates` | Required | Any | Certificates |
| GET | `/users/{id}/streak` | Required | Admin/Self | Streak info |
| GET | `/users/{id}/points` | Required | Admin/Self | Points history |
| GET | `/users/{id}/activity` | Required | Admin/Self | Activity feed |

### 10.3 Courses

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/courses` | Optional | Any | Catalog (published) |
| POST | `/courses` | Required | Admin/Instructor | Create course |
| GET | `/courses/{id}` | Optional | Any | Course detail |
| PUT | `/courses/{id}` | Required | Admin/Owner | Update |
| DELETE | `/courses/{id}` | Required | Admin | Archive/delete |
| POST | `/courses/{id}/publish` | Required | Admin/Owner | Publish |
| POST | `/courses/{id}/unpublish` | Required | Admin/Owner | Revert to draft |
| GET | `/courses/{id}/modules` | Required | Enrolled/Admin | List modules |
| POST | `/courses/{id}/modules` | Required | Admin/Owner | Create module |
| PUT | `/courses/{id}/modules/{mid}` | Required | Admin/Owner | Update module |
| DELETE | `/courses/{id}/modules/{mid}` | Required | Admin/Owner | Delete module |
| PUT | `/courses/{id}/modules/reorder` | Required | Admin/Owner | Drag reorder |
| GET | `/courses/{id}/modules/{mid}/lessons` | Required | Enrolled/Admin | List lessons |
| POST | `/courses/{id}/modules/{mid}/lessons` | Required | Admin/Owner | Create lesson |
| GET | `/lessons/{id}` | Required | Enrolled/Admin | Lesson content |
| PUT | `/lessons/{id}` | Required | Admin/Owner | Update lesson |
| DELETE | `/lessons/{id}` | Required | Admin/Owner | Delete lesson |
| POST | `/lessons/{id}/run-code` | Required | Enrolled | Execute code |
| GET | `/courses/{id}/analytics` | Required | Admin/Owner | Course analytics |
| GET | `/courses/{id}/enrollments` | Required | Admin/Owner | Enrolled students |
| POST | `/courses/{id}/rate` | Required | Enrolled | Submit rating |

### 10.4 Enrollments & Progress

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| POST | `/courses/{id}/enroll` | Required | Student | Self-enroll |
| DELETE | `/courses/{id}/enroll` | Required | Student | Drop |
| POST | `/courses/{id}/bulk-enroll` | Required | Admin | CSV bulk enrollment |
| GET | `/enrollments` | Required | Student | My enrollments |
| PUT | `/lessons/{id}/progress` | Required | Student | Update watch %/completion |
| GET | `/courses/{id}/progress` | Required | Student | Course progress |
| GET | `/courses/{id}/waitlist` | Required | Admin | View waitlist |

**PUT `/lessons/{id}/progress` body:**
```json
{ "watch_pct": 95, "watch_seconds": 1140, "is_completed": true }
```

### 10.5 Assessments

#### Quizzes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/quizzes` | Required | List quizzes |
| POST | `/courses/{id}/quizzes` | Required | Create quiz |
| GET | `/quizzes/{id}` | Required | Quiz detail |
| PUT | `/quizzes/{id}` | Required | Update quiz |
| DELETE | `/quizzes/{id}` | Required | Delete quiz |
| POST | `/quizzes/{id}/attempts` | Required | Start attempt |
| PUT | `/quizzes/{id}/attempts/{aid}` | Required | Save/submit answers |
| GET | `/quizzes/{id}/attempts` | Required | All attempts (admin) |
| GET | `/quizzes/{id}/attempts/mine` | Required | My attempts |
| GET | `/quiz-attempts/{id}` | Required | Attempt detail + results |

#### Assignments

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/assignments` | Required | List |
| POST | `/courses/{id}/assignments` | Required | Create |
| GET | `/assignments/{id}` | Required | Get detail |
| PUT | `/assignments/{id}` | Required | Update |
| DELETE | `/assignments/{id}` | Required | Delete |
| POST | `/assignments/{id}/submit` | Required | Submit |
| GET | `/assignments/{id}/submissions` | Required | All submissions |
| GET | `/assignments/{id}/submissions/mine` | Required | My submission |
| PUT | `/submissions/{id}/grade` | Required | Grade |
| POST | `/submissions/{id}/ai-grade` | Required | Trigger AI grading |
| POST | `/submissions/{id}/plagiarism` | Required | Run plagiarism |

#### Gradebook

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/gradebook` | Required | Full gradebook |
| GET | `/courses/{id}/gradebook/export` | Required | CSV export |
| POST | `/courses/{id}/gradebook/import` | Required | Bulk import |
| PUT | `/grades/{id}` | Required | Override grade |
| POST | `/extensions` | Required | Grant extension |

### 10.6 Live Learning

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/live-sessions` | Required | List sessions |
| POST | `/courses/{id}/live-sessions` | Required | Schedule session |
| GET | `/live-sessions/{id}` | Required | Session detail |
| PUT | `/live-sessions/{id}` | Required | Update |
| DELETE | `/live-sessions/{id}` | Required | Cancel |
| POST | `/live-sessions/{id}/start` | Required | Mark live |
| POST | `/live-sessions/{id}/end` | Required | End session |
| GET | `/live-sessions/{id}/attendees` | Required | Attendee list |
| POST | `/live-sessions/{id}/polls` | Required | Create poll |
| POST | `/live-sessions/{id}/polls/{pid}/respond` | Required | Vote |
| GET | `/live-sessions/{id}/polls/{pid}/results` | Required | Results |
| GET | `/instructors/{id}/office-hours` | Required | Office hour slots |
| POST | `/instructors/{id}/office-hours` | Required | Create slots |
| POST | `/office-hours/{id}/book` | Required | Book slot |
| DELETE | `/office-hour-bookings/{id}` | Required | Cancel booking |

### 10.7 AI Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/ai/chat` | Required | AI tutor message (SSE streaming) |
| GET | `/ai/conversations/{course_id}` | Required | Conversation history |
| DELETE | `/ai/conversations/{course_id}` | Required | Clear conversation |
| POST | `/ai/summarize/{lesson_id}` | Required | Generate/get summary |
| GET | `/ai/learning-path` | Required | Adaptive recommendations |
| POST | `/ai/generate-quiz/{lesson_id}` | Required | AI quiz generation |
| PUT | `/ai/generated-questions/{id}/approve` | Required | Approve AI questions |
| PUT | `/ai/generated-questions/{id}/reject` | Required | Reject |
| GET | `/ai/at-risk/{course_id}` | Required | At-risk report |
| POST | `/ai/search` | Required | Semantic search |
| GET | `/ai/recommendations` | Required | Course recommendations |

**POST `/ai/chat` body:**
```json
{ "course_id": "crs_001", "lesson_id": "les_042", "message": "Can you explain closures in JavaScript?" }
```

**POST `/ai/chat` response (SSE stream):**
```
data: {"chunk": "A closure is a function that"}
data: {"chunk": " remembers variables from its outer scope"}
data: {"done": true, "cited_lessons": ["les_038"], "token_count": 312}
```

### 10.8 Social & Collaboration

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/study-groups` | Required | List groups |
| POST | `/courses/{id}/study-groups` | Required | Create group |
| GET | `/study-groups/{id}` | Required | Group detail |
| POST | `/study-groups/{id}/join` | Required | Join |
| DELETE | `/study-groups/{id}/leave` | Required | Leave |
| GET | `/study-groups/{id}/messages` | Required | Chat history |
| POST | `/study-groups/{id}/messages` | Required | Send message |
| GET | `/peer-reviews/assigned` | Required | My assigned reviews |
| POST | `/peer-reviews/{id}` | Required | Submit review |
| PUT | `/peer-reviews/{id}/discard` | Required | Discard review |
| POST | `/mentorship/register` | Required | Register as mentor/mentee |
| GET | `/mentorship/matches` | Required | AI-generated matches |
| POST | `/mentorship/matches/{id}/accept` | Required | Accept match |
| DELETE | `/mentorship/matches/{id}` | Required | End mentorship |
| GET | `/lessons/{id}/collab-notes` | Required | Get note |
| PUT | `/lessons/{id}/collab-notes` | Required | Update note |
| POST | `/lessons/{id}/collab-notes/join` | Required | Join session |
| GET | `/feed` | Required | Activity feed |
| POST | `/feed/{id}/react` | Required | React to item |

### 10.9 Communication

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/announcements` | Required | My announcements |
| POST | `/announcements` | Required | Create |
| GET | `/courses/{id}/forum` | Required | List threads |
| POST | `/courses/{id}/forum` | Required | Create thread |
| GET | `/forum/threads/{id}` | Required | Thread + replies |
| PUT | `/forum/threads/{id}` | Required | Update |
| DELETE | `/forum/threads/{id}` | Required | Delete |
| POST | `/forum/threads/{id}/replies` | Required | Add reply |
| POST | `/forum/threads/{id}/vote` | Required | Vote |
| POST | `/forum/replies/{id}/vote` | Required | Vote reply |
| POST | `/forum/replies/{id}/accept` | Required | Best answer |
| GET | `/lessons/{id}/qa` | Required | List Q&A |
| POST | `/lessons/{id}/qa` | Required | Post question |
| POST | `/qa/{id}/answers` | Required | Post answer |
| POST | `/qa/answers/{id}/accept` | Required | Accept answer |
| GET | `/messages` | Required | Conversations |
| GET | `/messages/{user_id}` | Required | Conversation |
| POST | `/messages/{user_id}` | Required | Send message |
| PUT | `/messages/{user_id}/read` | Required | Mark read |
| GET | `/notifications` | Required | Notifications |
| PUT | `/notifications/read-all` | Required | Mark all read |
| PUT | `/notifications/preferences` | Required | Update prefs |

### 10.10 Certificates & Gamification

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/certificates` | Required | My certificates |
| GET | `/certificates/{id}/download` | Required | Download PDF |
| GET | `/verify/{verification_code}` | None | Public verify |
| GET | `/badges` | Required | All badge definitions |
| GET | `/leaderboard` | Required | Global leaderboard |
| GET | `/courses/{id}/leaderboard` | Required | Course leaderboard |
| GET | `/users/{id}/streak` | Required | Streak info |
| POST | `/users/{id}/streak/freeze` | Required | Use freeze token |
| GET | `/users/{id}/points` | Required | Points history |

### 10.11 Analytics & Reports

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/admin/dashboard` | Required | Admin KPIs |
| GET | `/admin/analytics/enrollments` | Required | Enrollment trends |
| GET | `/admin/analytics/revenue` | Required | Revenue trends |
| GET | `/admin/reports/enrollment` | Required | Enrollment report |
| GET | `/admin/reports/grades` | Required | Grades report |
| GET | `/admin/reports/compliance` | Required | Compliance report |
| GET | `/admin/reports/revenue` | Required | Revenue report |
| GET | `/admin/audit-logs` | Required | Audit logs |
| GET | `/instructor/dashboard` | Required | Instructor summary |
| GET | `/student/dashboard` | Required | Student summary |

### 10.12 Payments

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/courses/{id}/pricing` | Optional | Pricing tiers |
| POST | `/checkout/session` | Required | Stripe checkout session |
| POST | `/checkout/verify` | Required | Verify + activate enrollment |
| POST | `/webhooks/stripe` | None | Stripe webhook |
| POST | `/webhooks/razorpay` | None | Razorpay webhook |
| GET | `/payments/history` | Required | Payment history |
| GET | `/invoices/{id}/download` | Required | Download PDF invoice |
| POST | `/coupons/validate` | Required | Validate coupon |
| GET | `/admin/coupons` | Required | List coupons |
| POST | `/admin/coupons` | Required | Create coupon |
| GET | `/admin/payouts` | Required | Payout list |
| POST | `/admin/payouts/{id}/process` | Required | Trigger payout |

### 10.13 Integrations & Admin Ops

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/integrations` | Required | List integrations |
| PUT | `/integrations/{type}` | Required | Configure |
| DELETE | `/integrations/{type}` | Required | Disconnect |
| POST | `/integrations/drive/import` | Required | Import from Drive |
| GET | `/webhooks` | Required | List webhooks |
| POST | `/webhooks` | Required | Create webhook |
| GET | `/webhooks/{id}/deliveries` | Required | Delivery log |
| POST | `/tenants` | Required | Create tenant |
| PUT | `/tenants/{id}` | Required | Update branding |
| GET | `/departments` | Required | List departments |
| POST | `/departments` | Required | Create |
| GET | `/terms` | Required | List academic terms |
| POST | `/terms` | Required | Create term |
| POST | `/terms/{id}/activate` | Required | Set active term |
| GET | `/compliance/requirements` | Required | List requirements |
| POST | `/compliance/requirements` | Required | Create requirement |
| GET | `/compliance/report` | Required | Full compliance status |
| GET | `/api-keys` | Required | List API keys |
| POST | `/api-keys` | Required | Create API key |
| DELETE | `/api-keys/{id}` | Required | Revoke |
| GET | `/health` | None | Health check |

---

## 11. AI Integration (Gemini API)

### 11.1 Gemini SDK Setup

```typescript
// lib/ai/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
export const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
export const MAX_TOKENS = 1000;
```

### 11.2 AI Tutor — System Prompt

```typescript
// lib/ai/prompts.ts
export function buildTutorSystemPrompt(courseTitle: string, moduleSummaries: string): string {
  return `You are an expert tutor for the course "${courseTitle}".
You have deep knowledge of the following modules: ${moduleSummaries}.

Rules:
- Answer questions clearly and concisely.
- When referencing course content, cite the specific lesson name.
- If a question is outside the course scope, gently redirect.
- Never give complete code solutions for assignment questions — guide instead.
- Keep responses under 400 words unless the question requires more detail.
- Use markdown formatting: headers, code blocks, bullet points.
- Use KaTeX notation for mathematical expressions.`;
}
```

### 11.3 AI Tutor — Streaming Handler

```typescript
// app/api/v1/ai/chat/route.ts
import { model } from "@/lib/ai/gemini";
import { buildTutorSystemPrompt } from "@/lib/ai/prompts";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });

  const { courseId, message } = await req.json();
  const conversation = await getConversation(supabase, user.id, courseId);
  const systemPrompt = await buildTutorSystemPromptForCourse(supabase, courseId);

  const chat = model.startChat({
    systemInstruction: systemPrompt,
    history: conversation.messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    })),
  });

  const stream = await chat.sendMessageStream(message);

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      let fullText = "";
      for await (const chunk of stream.stream) {
        const text = chunk.text();
        fullText += text;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ chunk: text })}\n\n`));
      }
      await saveMessage(supabase, user.id, courseId, message, fullText);
      const citedLessons = extractLessonCitations(fullText);
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true, cited_lessons: citedLessons })}\n\n`));
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
  });
}
```

### 11.4 Essay Grader — Prompt

```typescript
// lib/ai/prompts.ts
export function buildEssayGraderPrompt(
  assignmentDescription: string,
  rubricJson: string,
  studentText: string
): string {
  return `You are grading a student assignment. Grade objectively and constructively.

Assignment: ${assignmentDescription}
Rubric: ${rubricJson}
Student submission: ${studentText}

Return ONLY valid JSON:
{
  "criterion_scores": {
    "criterion_id": {"level": "exemplary|proficient|developing|beginning", "pts": 0, "comment": "..."}
  },
  "total_score": 0,
  "max_score": 0,
  "overall_feedback": "...",
  "confidence": 0.85,
  "strengths": ["..."],
  "improvements": ["..."]
}`;
}
```

### 11.5 At-Risk Detection — Prompt

```typescript
export function buildAtRiskPrompt(data: {
  courseTitle: string; daysInactive: number; lessonsDone: number;
  lessonsTotal: number; completionPct: number; quizAvg: number;
  forumPosts: number; onTimePct: number; streak: number;
}): string {
  return `Analyze this student's engagement data and assess dropout risk.

Student data for course "${data.courseTitle}":
- Days since last login: ${data.daysInactive}
- Lessons completed: ${data.lessonsDone}/${data.lessonsTotal} (${data.completionPct}%)
- Quiz average score: ${data.quizAvg}%
- Forum posts this week: ${data.forumPosts}
- Assignments submitted on time: ${data.onTimePct}%
- Current streak: ${data.streak} days

Return ONLY valid JSON:
{
  "risk_score": 0-100,
  "risk_level": "low|medium|high",
  "top_factors": [
    {"factor": "...", "description": "...", "severity": "high|medium|low"}
  ],
  "suggested_intervention": "...",
  "email_subject": "...",
  "email_body": "..."
}`;
}
```

### 11.6 Adaptive Learning Path — Prompt

```typescript
export function buildLearningPathPrompt(data: {
  courseTitle: string; topicScores: string; weakTopics: string;
  strongTopics: string; availableResourcesJson: string; careerGoals: string;
}): string {
  return `Based on this student's performance, recommend the best next steps.

Course: ${data.courseTitle}
Recent quiz scores by topic: ${data.topicScores}
Weak areas (below 70%): ${data.weakTopics}
Strong areas (above 85%): ${data.strongTopics}
Available resources: ${data.availableResourcesJson}
Student's learning goals: ${data.careerGoals}

Return ONLY valid JSON:
{
  "recommendations": [
    {
      "priority": 1,
      "type": "lesson|quiz|resource|review",
      "resource_id": "...",
      "resource_title": "...",
      "reason": "...",
      "estimated_minutes": 15
    }
  ],
  "summary": "..."
}`;
}
```

### 11.7 Quiz Generator — Prompt

```typescript
export function buildQuizGeneratorPrompt(
  count: number, lessonTitle: string, lessonContent: string, types: string
): string {
  return `Generate ${count} quiz questions from this lesson content.

Lesson: "${lessonTitle}"
Content: ${lessonContent}
Question types requested: ${types}
Difficulty mix: 30% easy, 50% medium, 20% hard

Return ONLY valid JSON array:
[
  {
    "type": "mcq_single|mcq_multi|true_false|short_answer|essay|fill_blank",
    "content": "Question text (supports KaTeX)",
    "options": [{"id": "A", "text": "...", "is_correct": false}],
    "correct_answer": "...",
    "explanation": "Why this answer is correct...",
    "points": 1,
    "difficulty": "easy|medium|hard",
    "topic_tags": ["..."],
    "estimated_seconds": 60
  }
]`;
}
```

### 11.8 Lesson Summarizer — Prompt

```typescript
export function buildSummarizerPrompt(lessonTitle: string, content: string): string {
  return `Summarize this lesson content as a student study aid.

Lesson: "${lessonTitle}"
Content: ${content}

Return a structured summary in Markdown:
- 3-5 bullet points covering key concepts
- One "Key Takeaway" sentence
- 2-3 "Review Questions" the student should be able to answer
Keep total under 200 words.`;
}
```

### 11.9 Semantic Search — Implementation

```typescript
// lib/ai/semantic-search.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });

export async function getEmbedding(text: string): Promise<number[]> {
  const result = await embeddingModel.embedContent(text);
  return result.embedding.values;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
  const magB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
  return dot / (magA * magB);
}

export async function semanticSearch(query: string, courseId: string, limit = 5) {
  const supabase = createClient();
  const queryEmbedding = await getEmbedding(query);

  const { data: embeddings } = await supabase
    .from("content_embeddings")
    .select("resource_id, resource_type, embedding")
    .eq("course_id", courseId);

  return (embeddings ?? [])
    .map((item: any) => ({
      resource_id: item.resource_id,
      type: item.resource_type,
      score: cosineSimilarity(queryEmbedding, JSON.parse(item.embedding)),
    }))
    .sort((a: any, b: any) => b.score - a.score)
    .slice(0, limit);
}
```

> **Note:** Gemini's `text-embedding-004` model (768 dimensions) is used for all semantic embedding. A single `GEMINI_API_KEY` covers both text generation and embeddings — no separate embedding provider needed. Update the `content_embeddings.embedding` column to `JSONB` or a `vector(768)` column in Supabase (enable the `pgvector` extension for efficient ANN search at scale).

### 11.10 Course Recommendations — Prompt

```typescript
export function buildRecommendationPrompt(data: {
  completedCourses: string; enrolledCourses: string; strongTopics: string;
  badges: string; careerGoals: string; availableCoursesJson: string;
}): string {
  return `Recommend 3 courses for this student.

Student profile:
- Completed courses: ${data.completedCourses}
- Enrolled courses: ${data.enrolledCourses}
- Topics mastered: ${data.strongTopics}
- Badges earned: ${data.badges}
- Career goals: ${data.careerGoals}

Available courses: ${data.availableCoursesJson}

Return ONLY valid JSON:
{
  "recommendations": [
    {"course_id": "...", "title": "...", "reason": "..."}
  ]
}`;
}
```

---

## 12. Frontend Architecture

### 12.1 Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | Next.js 14+ (App Router) | File-based routing, RSC, SSR/SSG |
| Language | TypeScript 5+ | Strict mode, no `any` |
| Styling | Tailwind CSS | Utility-first; all CSS variables from §4 mapped to Tailwind config |
| Routing | Next.js App Router | File-based; no custom router needed |
| Animation | GSAP 3 | CardSwap, confetti, complex sequences (unchanged) |
| WebGL | OGL | FaultyTerminal shader (lightweight, unchanged) |
| Charts | Chart.js 4 | Dark theme, all dashboards |
| Rich Text | TipTap | Lesson editor, forum, assignments |
| Code Editor | CodeMirror 6 | Code lesson type |
| Math | KaTeX | Lesson + quiz math rendering |
| Video | Video.js 8 | Custom dark skin |
| i18n | next-intl | EN / HI / ES / FR |
| HTTP | Supabase JS client | `@supabase/supabase-js`; replaces custom fetch wrapper |
| Auth | Supabase Auth | `@supabase/ssr`; session via secure httpOnly cookies |
| WS / Realtime | Supabase Realtime | Built-in; replaces native WebSocket manager |

### 12.2 File Structure

```
vanguard-cms/                        ← Single Next.js monorepo (no separate frontend/)
├── app/                             ← Next.js App Router root
│   ├── (marketing)/                 ← Route group — no auth required
│   │   └── page.tsx                 ← Landing page
│   ├── (auth)/                      ← Route group — redirects if logged in
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (app)/                       ← Route group — auth required (middleware)
│   │   ├── dashboard/page.tsx
│   │   ├── courses/
│   │   │   ├── page.tsx             ← Course library / catalog
│   │   │   └── [id]/
│   │   │       ├── page.tsx         ← Course detail
│   │   │       └── lessons/[lid]/page.tsx ← Lesson viewer
│   │   ├── quiz/[id]/page.tsx
│   │   ├── ai-tutor/page.tsx
│   │   ├── certificates/page.tsx
│   │   ├── analytics/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── settings/page.tsx
│   │   ├── instructor/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── courses/[id]/builder/page.tsx
│   │   │   ├── gradebook/page.tsx
│   │   │   └── live-sessions/page.tsx
│   │   └── admin/
│   │       ├── dashboard/page.tsx
│   │       ├── users/page.tsx
│   │       ├── courses/page.tsx
│   │       ├── payments/page.tsx
│   │       ├── compliance/page.tsx
│   │       └── audit-logs/page.tsx
│   ├── verify/[code]/page.tsx       ← Public certificate verify
│   ├── api/v1/                      ← API Route handlers
│   │   ├── courses/route.ts
│   │   ├── courses/[id]/route.ts
│   │   ├── courses/[id]/enroll/route.ts
│   │   ├── modules/route.ts
│   │   ├── lessons/[id]/route.ts
│   │   ├── lessons/[id]/progress/route.ts
│   │   ├── quizzes/[id]/route.ts
│   │   ├── quizzes/[id]/submit/route.ts
│   │   ├── assignments/[id]/route.ts
│   │   ├── ai/chat/route.ts         ← SSE streaming endpoint
│   │   ├── ai/summarize/route.ts
│   │   ├── ai/quiz-generate/route.ts
│   │   ├── ai/grade-essay/route.ts
│   │   ├── ai/recommendations/route.ts
│   │   ├── search/route.ts
│   │   ├── admin/route.ts
│   │   ├── payments/checkout/route.ts
│   │   ├── webhooks/stripe/route.ts
│   │   ├── webhooks/razorpay/route.ts
│   │   └── health/route.ts
│   ├── layout.tsx                   ← Root layout (fonts, providers)
│   └── not-found.tsx                ← 404 with FaultyTerminal
├── components/
│   ├── ui/
│   │   ├── LightBeamButton.tsx
│   │   ├── GlassCard.tsx
│   │   ├── DarkInput.tsx
│   │   ├── StatTile.tsx
│   │   ├── ProgressRing.tsx
│   │   ├── ScoreBadge.tsx
│   │   ├── AvatarStack.tsx
│   │   ├── LiveBadge.tsx
│   │   ├── ToastNotification.tsx
│   │   └── Modal.tsx
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── course/
│   │   ├── CourseCard.tsx
│   │   ├── LessonList.tsx
│   │   ├── ProgressBar.tsx
│   │   └── EnrollButton.tsx
│   ├── special/
│   │   ├── EchoStack.tsx            ← layered text (unchanged)
│   │   ├── TextPressure.tsx         ← variable font proximity (unchanged)
│   │   ├── FaultyTerminal.tsx       ← WebGL OGL shader (unchanged)
│   │   ├── CardSwap.tsx             ← GSAP 3D cycling (unchanged)
│   │   └── NeuralLines.tsx          ← SVG bezier animation (unchanged)
│   ├── charts/
│   │   ├── BarChart.tsx
│   │   ├── LineChart.tsx
│   │   ├── RingChart.tsx
│   │   └── AreaChart.tsx
│   ├── editors/
│   │   ├── RichTextEditor.tsx       ← TipTap
│   │   ├── CodeEditor.tsx           ← CodeMirror 6
│   │   └── MathRenderer.tsx         ← KaTeX
│   └── ai/
│       ├── AIThinking.tsx           ← shimmer skeleton
│       └── ChatBubble.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                ← Browser Supabase client
│   │   └── server.ts                ← Server-side Supabase client (cookies)
│   ├── ai/
│   │   ├── gemini.ts                ← Gemini SDK setup
│   │   ├── prompts.ts               ← All prompt builder functions
│   │   └── semantic-search.ts       ← Embedding + cosine similarity
│   └── utils/
│       ├── storage.ts               ← IndexedDB (offline)
│       └── gsap-setup.ts            ← GSAP plugin registration
├── types/
│   ├── api.types.ts
│   ├── course.types.ts
│   ├── user.types.ts
│   └── ai.types.ts
├── middleware.ts                    ← Supabase Auth session refresh + route protection
├── public/
│   ├── fonts/                       ← Clash Display, Satoshi (self-hosted)
│   └── icons/                       ← SVG icons
├── supabase/
│   ├── migrations/                  ← SQL migration files (replaces Alembic)
│   └── seed.sql
├── tailwind.config.ts               ← Maps all §4 CSS tokens to Tailwind theme
├── next.config.ts                   ← CORS, image domains, env vars
└── vercel.json                      ← Cron jobs, headers, redirects
```

### 12.3 Route Protection (Next.js Middleware + Supabase Auth)

```typescript
// middleware.ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { /* get/set/delete helpers */ } }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;

  // Redirect unauthenticated users from protected routes
  if (!user && path.startsWith("/(app)")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  // Redirect authenticated users away from auth pages
  if (user && (path === "/login" || path === "/signup")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
```

Page transitions (fade + slide) are implemented via CSS `@keyframes` triggered by Next.js `<Link>` navigation — identical visual effect to the previous SPA router animation.

### 12.4 Supabase Client Utility

```typescript
// lib/supabase/client.ts — Browser (Client Components)
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// lib/supabase/server.ts — Server (Server Components, Route Handlers)
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function createClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookieStore.getAll(), setAll: (c) => c.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) } }
  );
}
```

All data fetching uses `supabase.from('table').select(...)` directly in Server Components, or via `/app/api/v1/` route handlers for mutations and AI calls. RLS policies on Supabase enforce authorization automatically — no manual permission checks in TypeScript.

### 12.5 Supabase Realtime (replaces native WebSocket manager)

```typescript
// components/study-group/GroupChat.tsx
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";

export function GroupChat({ groupId }: { groupId: string }) {
  const supabase = createClient();
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const channel = supabase
      .channel(`study-group:${groupId}`)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "group_messages",
        filter: `group_id=eq.${groupId}`,
      }, (payload) => setMessages((prev) => [...prev, payload.new]))
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [groupId]);

  // ... render
}
```

Supabase Realtime replaces the native WebSocket manager for: study group chat, collaborative notes, live poll voting, lesson Q&A, and direct messaging. Auto-reconnect and multiplexing are handled by the Supabase client library internally.

---

## 13. Backend Architecture

> **Architecture Note:** There is no separate backend service. All server-side logic lives in Next.js API Route handlers (`/app/api/`) deployed to Vercel. The database, auth, file storage, and realtime layers are all provided by Supabase. This eliminates the need for `main.py`, SQLAlchemy, Alembic, Pydantic, bcrypt, JWT libraries, APScheduler, Redis, and any Docker container management.

### 13.1 Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | Next.js 14+ API Routes | `/app/api/**/route.ts`; Edge or Node.js runtime |
| Language | TypeScript 5+ | Zod for request validation |
| Database | Supabase PostgreSQL | `@supabase/supabase-js`; RLS replaces middleware auth checks |
| Auth | Supabase Auth | Built-in JWT, bcrypt, Google OAuth (dashboard toggle) |
| AI | Google Generative AI SDK | `@google/generative-ai`; Gemini 1.5 Pro |
| PDF | `pdf-lib` | Certificates + invoices |
| Cron Jobs | Vercel Cron Jobs | Declared in `vercel.json`; invoke internal API routes |
| Email | Resend SDK | Transactional emails via `resend` npm package |
| File Storage | Supabase Storage | Buckets for videos, PDFs, avatars; no local FS |
| Code Sandbox | Judge0 (hosted/self-hosted) | REST API; isolated execution (see §13.4) |
| Audio | OpenAI Whisper API | Auto-captioning via `/app/api/v1/captions/route.ts` |
| Payments | Stripe SDK + Razorpay | Webhook handlers as Next.js API routes |
| Error Tracking | Sentry Next.js SDK | `@sentry/nextjs` |
| Validation | Zod | Request body + query param schemas |
| CORS | `next.config.ts` | `headers()` export |
| Rate Limiting | `@upstash/ratelimit` | Redis-backed (Upstash free tier) |

### 13.2 API Route Pattern

```typescript
// app/api/v1/courses/route.ts
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const CreateCourseSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(2000),
  price: z.number().min(0),
  category_id: z.string().uuid(),
});

export async function GET(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "20"), 100);

  const { data, error, count } = await supabase
    .from("courses")
    .select("id, title, thumbnail_url, price, instructor:users(name, avatar_url), enrollments_count", { count: "exact" })
    .eq("is_published", true)
    .range((page - 1) * limit, page * limit - 1);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ data, page, limit, total: count });
}

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = CreateCourseSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 422 });

  const { data, error } = await supabase
    .from("courses")
    .insert({ ...parsed.data, instructor_id: user.id })
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data, { status: 201 });
}
```

> **RLS Note:** `supabase.from("courses").select(...)` in a Server Component or Route Handler automatically respects Row-Level Security policies based on the authenticated user's JWT. No manual `WHERE user_id = $1` checks needed.

### 13.3 AI Streaming (SSE)

See §11.3 for the full implementation. AI streaming uses Next.js `ReadableStream` with `text/event-stream` content type — no separate Python streaming server required.

### 13.4 Code Sandbox (Judge0)

```typescript
// app/api/v1/lessons/[id]/run-code/route.ts
import { LANGUAGE_IDS } from "@/lib/code-runner/languages";

const JUDGE0_URL = process.env.JUDGE0_URL ?? "https://judge0-ce.p.rapidapi.com";

export async function POST(req: Request) {
  const { code, language, test_cases } = await req.json();

  const results = await Promise.all(
    test_cases.map(async (test: any) => {
      const resp = await fetch(`${JUDGE0_URL}/submissions?wait=true`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: btoa(code),
          language_id: LANGUAGE_IDS[language],
          stdin: btoa(test.input),
          cpu_time_limit: 5,
          memory_limit: 262144,
        }),
      });
      const data = await resp.json();
      const actual = atob(data.stdout ?? "").trim();
      return {
        passed: actual === test.expected_output.trim(),
        actual,
        expected: test.expected_output.trim(),
        error: data.stderr ? atob(data.stderr).slice(0, 500) : null,
      };
    })
  );

  return Response.json({ results, all_passed: results.every((r: any) => r.passed) });
}
```

> Set `JUDGE0_URL` to either the RapidAPI hosted Judge0 CE endpoint, or a self-hosted Judge0 instance. Self-hosting is straightforward via the official Judge0 Docker Compose setup. Until Judge0 is configured, return `503 Service Unavailable`.

### 13.5 Background Jobs (Vercel Cron)

```json
// vercel.json (cron declarations)
{
  "crons": [
    { "path": "/api/cron/at-risk-detection",    "schedule": "0 2 * * *"   },
    { "path": "/api/cron/update-streaks",        "schedule": "1 0 * * *"   },
    { "path": "/api/cron/update-leaderboard",    "schedule": "30 2 * * *"  },
    { "path": "/api/cron/ai-recommendations",    "schedule": "0 3 * * 1"   },
    { "path": "/api/cron/compliance-reminders",  "schedule": "0 8 * * *"   },
    { "path": "/api/cron/process-embeddings",    "schedule": "*/15 * * * *"}
  ]
}
```

```typescript
// app/api/cron/at-risk-detection/route.ts
export async function GET(req: Request) {
  // Protect cron routes from public access
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  await runAtRiskDetection();
  return Response.json({ ok: true });
}
```

Each cron target is a standard Next.js API route — no separate process, no APScheduler, no Celery, no Redis worker.

### 13.6 File Uploads (Supabase Storage)

```typescript
// app/api/v1/upload/route.ts
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const bucket = formData.get("bucket") as string; // "videos" | "pdfs" | "avatars"

  // Validate type + size
  const MAX_SIZES: Record<string, number> = { videos: 500_000_000, pdfs: 50_000_000, avatars: 5_000_000 };
  if (file.size > (MAX_SIZES[bucket] ?? 10_000_000)) {
    return Response.json({ error: "File too large" }, { status: 413 });
  }

  const ext = file.name.split(".").pop();
  const path = `${user.id}/${crypto.randomUUID()}.${ext}`;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) return Response.json({ error: error.message }, { status: 500 });

  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
  return Response.json({ url: publicUrl, path: data.path }, { status: 201 });
}
```

---
## 14. Deployment Plan

### 14.1 Architecture Overview

```
                ┌─────────────────────────────────────────────┐
                │           Vercel (Global CDN + Edge)         │
                │                                              │
                │  ┌──────────────┐    ┌────────────────────┐ │
                │  │  Next.js     │    │  Next.js API       │ │
                │  │  Pages / RSC │    │  Routes (/app/api) │ │
                │  │  (SSR/SSG)   │    │  + Cron Jobs       │ │
                │  └──────────────┘    └────────────────────┘ │
                └──────────────────────────────┬──────────────┘
                                               │
                ┌──────────────────────────────▼──────────────┐
                │                   Supabase                   │
                │                                              │
                │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
                │  │PostgreSQL│  │  Auth    │  │ Storage  │  │
                │  │ + RLS    │  │(JWT/OAuth│  │ (Files/  │  │
                │  │ + pgvector│ │ /Google) │  │  Videos) │  │
                │  └──────────┘  └──────────┘  └──────────┘  │
                │                                              │
                │  ┌──────────────────────────────────────┐   │
                │  │   Supabase Realtime (WebSocket hub)   │   │
                │  └──────────────────────────────────────┘   │
                └─────────────────────────────────────────────┘
                         │                          │
              ┌──────────▼──────────┐   ┌──────────▼──────────┐
              │   External Services  │   │    Upstash Redis     │
              │  Stripe · Razorpay  │   │  (Rate limiting via  │
              │  Resend · Sentry    │   │  @upstash/ratelimit) │
              │  OpenAI Whisper     │   └─────────────────────┘
              │  Judge0 · Gemini    │
              └─────────────────────┘
```

### 14.2 Environments

| Environment | Frontend | API | Database | Notes |
|-------------|---------|-----|---------|-------|
| Local (dev) | `next dev` (localhost:3000) | Same process | Supabase local via `supabase start` | `supabase` CLI spins up local Postgres + Auth |
| Staging | Vercel Preview (auto on PR) | Vercel serverless | Supabase staging project | Auto-deploys on every push |
| Production | Vercel Production | Vercel serverless | Supabase production project | Push to `main` triggers deploy |

### 14.3 Vercel Configuration

```json
// vercel.json
{
  "crons": [
    { "path": "/api/cron/at-risk-detection",   "schedule": "0 2 * * *"    },
    { "path": "/api/cron/update-streaks",       "schedule": "1 0 * * *"    },
    { "path": "/api/cron/update-leaderboard",   "schedule": "30 2 * * *"   },
    { "path": "/api/cron/ai-recommendations",   "schedule": "0 3 * * 1"    },
    { "path": "/api/cron/process-embeddings",   "schedule": "*/15 * * * *" }
  ],
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "https://vanguard.app" },
        { "key": "Access-Control-Allow-Methods", "value": "GET,POST,PUT,DELETE,OPTIONS" },
        { "key": "Access-Control-Allow-Headers", "value": "Content-Type, Authorization" }
      ]
    }
  ]
}
```

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { domains: ["*.supabase.co"] },
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
};

export default nextConfig;
```

### 14.4 Environment Variables

```bash
# .env.local (local dev) — set same keys in Vercel dashboard for staging + prod

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...            # server-only (never expose to client)

# AI
GEMINI_API_KEY=AIza...

# Payments
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...

# Email
RESEND_API_KEY=re_...

# Code execution
JUDGE0_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=...

# Audio captioning
OPENAI_API_KEY=sk-...                       # Whisper only; no GPT usage

# Zoom (live sessions)
ZOOM_CLIENT_ID=...
ZOOM_CLIENT_SECRET=...
ZOOM_ACCOUNT_ID=...

# Cron security
CRON_SECRET=<random 32-char string>

# Rate limiting
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...

# Error tracking
SENTRY_DSN=https://...
SENTRY_ORG=...
SENTRY_PROJECT=...

NEXT_PUBLIC_APP_URL=https://vanguard.app
NODE_ENV=production
```

### 14.5 Database Migration Strategy (Supabase)

```
Local development:
  → supabase start                           (spins up local Postgres)
  → supabase db diff --schema public         (generates SQL diff)
  → supabase migration new <name>            (creates migration file)
  → supabase db push                         (applies to local)

Staging:
  → supabase link --project-ref <ref>
  → supabase db push --linked                (applies pending migrations)

Production:
  → supabase db push --linked                (run in CI/CD step after tests)

No Alembic. No SQLAlchemy. No Python migration scripts.
All schema changes are plain SQL files in supabase/migrations/.
```

### 14.6 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy Vanguard CMS

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20" }
      - run: npm ci
      - run: npm run type-check
      - run: npm run lint
      - run: npm run test

  migrate:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - run: supabase db push --linked
        env:
          SUPABASE_ACCESS_TOKEN: ${{ secrets.SUPABASE_ACCESS_TOKEN }}
          SUPABASE_DB_PASSWORD: ${{ secrets.SUPABASE_DB_PASSWORD }}

  deploy:
    needs: migrate
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

### 14.7 Cost Estimate (MVP)

| Service | Provider | Cost |
|---------|---------|------|
| Frontend + API | Vercel Hobby | Free |
| Database + Auth + Storage + Realtime | Supabase Free | Free |
| Rate limiting | Upstash Free | Free |
| Email | Resend Free (3k/mo) | Free |
| AI | Gemini API (pay per use) | ~$0–$20/mo |
| Code execution | Judge0 CE self-hosted | ~$5–10/mo (VPS) |
| Error tracking | Sentry Free | Free |
| **Total (MVP)** | | **~$5–$30/mo** |

### 14.8 Performance Optimization

```
Frontend (Next.js):
  ✓ Server Components (RSC) — zero client JS for static content
  ✓ Next.js Image with Supabase CDN domains
  ✓ Font preload (Clash Display, Satoshi — self-hosted in /public/fonts)
  ✓ Dynamic imports for heavy components (CodeMirror, Video.js, OGL)
  ✓ Tailwind CSS — purged at build time; < 10 KB stylesheet
  ✓ GSAP animations GPU-accelerated (transform/opacity only)

Backend (Supabase + Vercel):
  ✓ Supabase connection pooling via PgBouncer (built-in)
  ✓ Supabase Edge caching for read-heavy queries
  ✓ `unstable_cache` in Next.js for leaderboard + recommendations
  ✓ Pagination on all list endpoints
  ✓ pgvector indexes on content_embeddings for ANN semantic search
  ✓ Database indexes on all FK + query-hot columns

AI:
  ✓ Summary caching (generated_at + invalidated_at columns)
  ✓ Recommendation caching (weekly Cron refresh)
  ✓ Embedding caching (content_hash comparison before re-embedding)
  ✓ Streaming SSE responses for perceived latency
```

### 14.9 Security Checklist

```
Auth:
  ✓ Supabase Auth manages bcrypt hashing + JWT issuance
  ✓ httpOnly session cookie via @supabase/ssr
  ✓ Google OAuth — enabled in Supabase Auth dashboard (no custom code)
  ✓ Password reset + email verification — built into Supabase Auth

API:
  ✓ Rate limiting: @upstash/ratelimit (100 req/min unauth, 1000 auth)
  ✓ CORS restricted to vanguard.app in vercel.json headers
  ✓ RLS policies on every Supabase table (replaces manual permission checks)
  ✓ Zod input validation on all mutation routes
  ✓ Webhook signatures: HMAC-SHA256 (Stripe + Razorpay)
  ✓ File uploads: MIME type check + size limit in Supabase Storage policies

Infra:
  ✓ HTTPS everywhere (Vercel + Supabase, enforced by default)
  ✓ All secrets in Vercel dashboard env vars (never in source)
  ✓ SUPABASE_SERVICE_ROLE_KEY used only server-side in route handlers
  ✓ Code sandbox: Judge0 provides full isolation (no subprocess on server)
  ✓ SCORM: sandboxed iframe with `sandbox` attribute
```

---
## 15. Non-Functional Requirements

### 15.1 Performance Targets

| Metric | Target |
|--------|--------|
| LCP (4G) | < 2.5s |
| API GET (P95) | < 300ms |
| API POST (P95) | < 500ms |
| AI chat first token | < 2s (streaming) |
| AI summarization | < 5s |
| Video lesson start | < 1s to first frame |
| Search results | < 800ms |
| WebSocket message | < 100ms round-trip |

### 15.2 Scalability Notes

- Supabase PostgreSQL scales vertically; upgrade plan tier for more connections / compute
- Supabase PgBouncer (connection pooling) is built-in — no separate pooler to configure
- File storage: Supabase Storage with CDN delivery — no local FS or S3 abstraction layer needed
- Background jobs: Vercel Cron → for heavy workloads, offload to a dedicated Supabase Edge Function or a Worker service
- Realtime: Supabase Realtime handles WebSocket multiplexing at scale; upgrade plan for higher concurrent channel limits

### 15.3 Reliability

- Supabase automatic daily backups (Point-in-Time Recovery on paid plans)
- Sentry Next.js SDK for error tracking in all environments
- `GET /api/health` endpoint for uptime monitors
- Graceful degradation: if Gemini API is down, AI features show "temporarily unavailable" toast
- Supabase Realtime auto-reconnects on drop (handled by client library)
- Webhook delivery retry: exponential backoff, 5 max attempts

### 15.4 Accessibility (WCAG 2.1 AA)

- 4.5:1 contrast ratio on all color pairs
- Tab-focusable all interactive elements; visible focus rings
- `aria-live="assertive"` on all error messages
- `role` attributes on all custom components
- Skip-to-main-content link on every page
- Color never sole indicator of state (icon always paired)
- Video player keyboard shortcuts
- Reading mode for lesson content
- Text-to-speech for text lessons
- Colorblind mode filter options

---

## 16. Implementation Phases & Build Order

### Phase 1 — Foundation (Weeks 1–3)

**Backend / Infrastructure:**
- [ ] Create Supabase project (production + staging)
- [ ] Install `supabase` CLI; initialize local dev with `supabase start`
- [ ] Write SQL migration for all 75+ tables (`supabase/migrations/001_initial_schema.sql`)
- [ ] Enable RLS on every table; write RLS policies for all roles
- [ ] Enable Google OAuth in Supabase Auth dashboard (no code required)
- [ ] Configure Supabase Storage buckets (`videos`, `pdfs`, `avatars`) with size + MIME policies
- [ ] Configure email templates in Supabase Auth (verify, reset, invite)
- [ ] Course CRUD API routes (`/app/api/v1/courses/`)
- [ ] Module + Lesson CRUD (all 9 lesson types)
- [ ] Enrollment + lesson progress tracking
- [ ] Multi-tenant `tenant_id` RLS policy enforcement
- [ ] `GET /api/health` route

**Frontend:**
- [ ] `create-next-app` with TypeScript + Tailwind; map all §4 CSS tokens to `tailwind.config.ts`
- [ ] Supabase Auth middleware (`middleware.ts`) for route protection
- [ ] Sidebar + Header layout components
- [ ] FaultyTerminal WebGL component (OGL — unchanged)
- [ ] Landing page (all 9 sections)
- [ ] TextPressure hero integration
- [ ] CardSwap course preview integration
- [ ] EchoStack typography component
- [ ] Login / Signup pages (Supabase Auth UI or custom forms with `supabase.auth.signUp()`)
- [ ] Google OAuth sign-in button (`supabase.auth.signInWithOAuth({ provider: "google" })`)
- [ ] Student Dashboard (stats + chart + course grid)
- [ ] LightBeamButton integrated on all CTAs

---

### Phase 2 — Assessment Engine (Weeks 4–5)

**Backend:**
- [ ] Question Bank + Questions CRUD
- [ ] Quiz Builder (all 8 question types, randomization, draw from pool)
- [ ] Quiz Taking (timer, auto-save, tab detection, proctoring snapshots)
- [ ] Assignment Builder + Rubric Builder
- [ ] Submission + Grading workflow (instructor grading, AI trigger, plagiarism)
- [ ] Gradebook (weighted averages, CSV export)
- [ ] Peer Review system (assignment, random allocation, score averaging)
- [ ] Extensions + Grace periods
- [ ] Competency gates enforcement

**Frontend:**
- [ ] Course Library / Catalog page (filter row + horizontal scroll)
- [ ] Course Detail page (5 tabs)
- [ ] Lesson Viewer (all lesson type renderers)
- [ ] CodeMirror 6 code editor integration
- [ ] KaTeX math renderer integration
- [ ] Quiz page (timer ring, navigation sidebar, flag)
- [ ] Quiz results page (confetti via GSAP)
- [ ] Gradebook view (student + instructor)

---

### Phase 3 — AI Layer (Weeks 6–7)

**Backend:**
- [ ] Install `@google/generative-ai`; set up `lib/ai/gemini.ts` with `GEMINI_API_KEY`
- [ ] All prompt builder functions in `lib/ai/prompts.ts` (§11.2 – §11.10)
- [ ] AI Tutor Chat — SSE streaming via Gemini `sendMessageStream()` (`/api/v1/ai/chat`)
- [ ] Lesson Summarizer (text + VTT → Gemini → cached in `lesson_summaries` table)
- [ ] AI Quiz Generator + instructor approval flow
- [ ] AI Essay Grader (human-in-the-loop, `gradeEssay()` → JSON)
- [ ] At-Risk Detection (Vercel Cron nightly job → Gemini → email via Resend)
- [ ] Adaptive Learning Path (post-quiz Gemini call → recommendations)
- [ ] Semantic Search — `text-embedding-004` embeddings + pgvector cosine search
- [ ] Enable `pgvector` extension in Supabase; set `content_embeddings.embedding vector(768)`
- [ ] Course Recommendations (weekly Cron job)
- [ ] Auto-Captioning (OpenAI Whisper API → `captions` table)
- [ ] Content embeddings Cron indexer (`/api/cron/process-embeddings`)

**Frontend:**
- [ ] AI Tutor Chat page (NeuralLines bg, streaming render, SSE)
- [ ] Lesson Summarizer button + modal
- [ ] AI Quiz Generator UI (instructor review + approve/reject)
- [ ] Semantic search integration in catalog
- [ ] At-risk student dashboard panel (admin)
- [ ] Adaptive recommendations widget on student dashboard
- [ ] AIThinking shimmer component

---

### Phase 4 — Live & Social (Week 8)

**Backend:**
- [ ] Live Session scheduling + Zoom/Meet API integration
- [ ] Session recordings via Zoom webhook
- [ ] Interactive whiteboard (Excalidraw embed state storage)
- [ ] Office Hours booking system
- [ ] Live Polls CRUD + real-time voting (Supabase Realtime channels)
- [ ] Study Groups (CRUD + Supabase Realtime chat + shared notes)
- [ ] Discussion Forum (threads, replies, voting, best answer)
- [ ] Lesson Q&A system
- [ ] Direct Messaging (Supabase Realtime)
- [ ] Collaborative Notes (Supabase Realtime + versioning)
- [ ] Mentorship Matching (AI-assisted)
- [ ] Activity Feed
- [ ] Announcements
- [ ] Notifications (in-app + email via Resend + push skeleton)

**Frontend:**
- [ ] Live Session card + join flow
- [ ] Office Hours booking calendar
- [ ] Study Group pages (chat + shared notes)
- [ ] Forum pages (threads + replies + voting)
- [ ] Lesson Q&A component (within Lesson Viewer)
- [ ] Direct Messaging pages
- [ ] Notification bell + dropdown
- [ ] Activity Feed widget (Dashboard)
- [ ] Mentorship UI (register, view matches, accept)

---

### Phase 5 — Payments, Gamification & Admin (Week 9)

**Backend:**
- [ ] Stripe integration (checkout session, webhooks, Connect)
- [ ] Razorpay webhook handler
- [ ] Coupon codes (validation, bulk generation)
- [ ] Revenue splits + monthly payouts
- [ ] Invoice PDF generation (`pdf-lib`, TypeScript)
- [ ] Certificate PDF generation (`pdf-lib`, Clash Display font embed)
- [ ] Badges (definitions + background job awarder)
- [ ] Points ledger (event-triggered writes)
- [ ] Leaderboard (nightly recalculation + cache)
- [ ] Streaks (daily reset job + freeze token logic)
- [ ] Waitlist auto-promotion
- [ ] Compliance tracking + reminders
- [ ] Audit logs (middleware auto-write)
- [ ] Semester management + term rollover
- [ ] Department hierarchy

**Frontend:**
- [ ] Checkout flow (Stripe Elements)
- [ ] Coupon code input on checkout
- [ ] Payment history + invoice download
- [ ] Certificates page (grid + PDF download + verify link)
- [ ] `/verify/:code` public page
- [ ] Badges + Achievements page
- [ ] Leaderboard page (tabs: weekly/monthly/all-time)
- [ ] Streak calendar heatmap (GitHub contribution style)
- [ ] Admin: Users management table
- [ ] Admin: Revenue + payout management
- [ ] Admin: Compliance dashboard
- [ ] Admin: Audit log viewer

---

### Phase 6 — Integrations, Accessibility & Polish (Week 10)

**Backend:**
- [ ] Google Calendar sync (OAuth, event create/update/delete)
- [ ] Slack/Discord webhook notifications
- [ ] Google Drive import (OAuth, Picker API proxy)
- [ ] SSO/SAML 2.0 + LDAP setup
- [ ] Outbound webhook system (events, HMAC, retry)
- [ ] Public REST API + API key management
- [ ] SCORM parser + xAPI LRS endpoint
- [ ] Rate limiting with `@upstash/ratelimit` on all API routes
- [ ] Sentry Next.js SDK integration (`@sentry/nextjs`)
- [ ] Admin bulk operations (import, email, enrollment CSV)

**Frontend:**
- [ ] Google Calendar connect UI
- [ ] Slack/Discord webhook config UI (admin)
- [ ] Google Drive import picker (lesson builder)
- [ ] SSO configuration UI (admin)
- [ ] Text-to-speech on text lessons (Web Speech API)
- [ ] Reading mode toggle (distraction-free)
- [ ] Colorblind mode (CSS filter apply)
- [ ] Font size control in settings
- [ ] Keyboard navigation audit (all modals, dropdowns, quiz)
- [ ] WCAG contrast audit + fixes
- [ ] next-intl multilingual setup (EN/HI/ES/FR)
- [ ] Mobile responsive audit (all pages; Next.js Image for all media)
- [ ] Performance audit (Lighthouse ≥ 90; Next.js bundle analysis)
- [ ] Final QA (all happy paths + edge cases)

---

## 17. Unique Differentiators

What makes Vanguard CMS unforgettable:

1. **FaultyTerminal Login** — WebGL CRT shader (OGL) on the login page. Nobody else has this on an LMS. Instant "this is different" impression.

2. **TextPressure Hero** — Variable font wght 100→900 on cursor proximity. Landing headline responds to the user's presence before they've clicked anything.

3. **Electric Lime + Deep Black** — The `#c4ff00` on `#0a0a0a` color system is distinctive, modern, and immediately recognizable as a brand.

4. **EchoStack Typography** — Every hero heading has depth through layered offset text. Static screenshots look like motion.

5. **CardSwap Course Preview** — GSAP 3D perspective card cycling on landing. Cinematic, not generic.

6. **Gemini AI Tutor with Streaming** — SSE streaming means the AI feels like it's thinking in real time. Course-aware context (module summaries in system prompt) means it answers like an actual tutor who has read the course.

7. **NeuralLines AI Section** — Animated SVG bezier path connections on the AI Tutor page make the AI feel visual and real, not just a chatbox.

8. **GSAP Confetti on Quiz Pass** — An unexpected delight moment. Students will want to pass quizzes just to see it.

9. **Grayscale → Color Hover** — Course catalog images transition from `grayscale(20%)` to full color on hover. Premium, subtle, memorable.

10. **Full Certificate Pipeline** — Course completion → ReportLab PDF (Clash Display font embedded, gold accents, QR verification code) → LinkedIn share. Closes the learning loop with a tangible reward.

11. **At-Risk Detection** — Nightly Gemini analysis of student engagement data with automatic intervention emails. Most LMS platforms don't have this, let alone AI-powered.

12. **Semantic Search** — "how do promises work in async JavaScript" finds the right lesson even if the word "promise" never appears in the title.

13. **Proctored Quiz with AI Flagging** — Webcam snapshots analyzed by Gemini for face detection. Automatic submission on 3 tab switches. Institutional-grade.

14. **Luxury Certificate Design** — Not a generic diploma. Dark luxury template with Clash Display font, gold accents, and a verification QR. Something a student actually wants to share.

---

---

## 18. Complete User Workflow Diagrams

### 18.1 Student Onboarding Flow

```
[Visitor hits landing page]
        │
        ▼
[Clicks "Start Learning Free"]
        │
        ▼
[Signup Step 1: Email + Password]
        │  validation (8 chars, 1 upper, 1 num)
        ▼
[Signup Step 2: Name + Role selection]
        │  clicks "Student" card
        ▼
[Signup Step 3: Interest tags]
        │  selects 3–5 topic tags
        ▼
[Account created → POST /auth/register]
        │
        ├── Email verification sent (SMTP)
        │
        ▼
[Redirected to dashboard with "Verify Email" banner]
        │
        ▼
[Student clicks verification link in email]
        │  GET /auth/verify-email?token=...
        ▼
["Email verified ✓" toast → banner dismissed]
        │
        ▼
[Student Dashboard — "Recommended for you" (AI)]
        │
        ▼
[Student clicks course → Course Detail]
        │
        ├── Free course: "Enroll Now" → POST /courses/{id}/enroll
        │
        └── Paid course: "Enroll for $49" → POST /checkout/session
                              │
                              ▼
                      [Stripe Checkout page]
                              │
                    payment_intent.succeeded
                              │
                              ▼
                      [POST /checkout/verify]
                              │
                              ▼
                      [Enrollment created → Redirect to Course]
```

---

### 18.2 Course Creation Flow (Instructor)

```
[Instructor Dashboard]
        │
        ▼
[Click "+ New Course"]
        │
        ▼
[Course Builder — Step 1: Basic Info]
        │  title, description (TipTap), thumbnail upload,
        │  category, tags, difficulty, language, pricing
        ▼
[Auto-saved as Draft → POST /courses]
        │
        ▼
[Course Builder — Step 2: Curriculum]
        │
        ├── "+ Add Module" → drag-to-reorder
        │        │
        │        └── "+ Add Lesson" (choose type)
        │                 │
        │                 ├── Video: upload MP4 or embed URL
        │                 │     └── Background job: OpenAI Whisper API → VTT captions
        │                 │
        │                 ├── Text: TipTap rich editor + KaTeX
        │                 │
        │                 ├── Code: CodeMirror + test case builder
        │                 │
        │                 ├── Quiz: opens Quiz Builder modal
        │                 │     ├── Select from Question Bank
        │                 │     ├── Set timer, attempts, passing %
        │                 │     └── Save → quiz linked to lesson
        │                 │
        │                 └── Assignment: title, rubric builder,
        │                               due date, submission types
        │
        ▼
[Course Builder — Step 3: Settings]
        │  visibility, enrollment dates, capacity,
        │  prerequisite courses, passing grade %
        ▼
[Preview mode → view as student]
        │
        ▼
[Click "Submit for Review" → status: review]
        │
        ▼
[Admin reviews → "Publish" → status: published]
        │  POST /courses/{id}/publish
        │  audit_log entry created
        ▼
[Course visible in catalog]
        │
        ▼
[AI "Generate Quiz" button on any text lesson]
        │  POST /ai/generate-quiz/{lesson_id}
        │  Gemini reads lesson → returns N questions
        ▼
[Instructor reviews AI questions → approve/reject each]
        │  PUT /ai/generated-questions/{id}/approve
        ▼
[Questions added to question bank + linked to quiz]
```

---

### 18.3 Quiz Taking Flow (Student)

```
[Student on Course page → clicks "Start Quiz"]
        │
        ▼
[Quiz intro: title, rules, timer, attempts remaining]
        │
        ├── Proctoring enabled?
        │     └── YES → getUserMedia() for webcam
        │               (user must grant permission)
        ▼
[POST /quizzes/{id}/attempts → attempt created]
        │
        ▼
[Quiz interface renders]
        │  Questions loaded (randomized if enabled)
        │  Timer starts (circular ring depleting)
        │
        ├── Student answers each question
        │     ├── MCQ: click option card (lime border on select)
        │     ├── Essay: TipTap editor
        │     └── Code: CodeMirror inline
        │
        ├── Every 30s: PUT /quizzes/{id}/attempts/{id} (autosave)
        │
        ├── Tab switch detected (visibilitychange event)
        │     ├── Strike 1 → warning toast "Tab switch logged (1/3)"
        │     ├── Strike 2 → warning toast "Final warning (2/3)"
        │     └── Strike 3 → auto-submit + status = 'flagged'
        │
        ├── Webcam snapshot every 60s (if proctoring)
        │     └── Stored in proctoring_data JSON
        │
        ├── Timer expires → auto-submit
        │
        └── Student clicks "Submit Quiz"
              │  confirmation modal
              │
              ▼
        [PUT /quizzes/{id}/attempts/{id} with action:"submit"]
              │
              ▼
        [Scoring:
          MCQ/TF/Fill: auto-graded server-side
          Essay: queued for AI grading (if enabled) + instructor review]
              │
              ▼
        [Quiz Results page]
              │
              ├── Passed (≥ passing_score_pct):
              │     ├── GSAP confetti burst
              │     ├── Points awarded (+25 pts, +50 if perfect)
              │     ├── Badge check (quiz_perfect criteria)
              │     ├── Adaptive path updated (Gemini call)
              │     └── Lesson marked complete (if linked)
              │
              └── Failed:
                    ├── Score + per-question breakdown shown
                    ├── "Retry" button (if attempts remaining + cooldown elapsed)
                    └── Adaptive path: "Review Lesson X before retrying"
```

---

### 18.4 Assignment Submission & Grading Flow

```
[Student on Assignment page]
        │
        ├── Sees: description, rubric preview, due date, submission type
        │
        ▼
[Student prepares submission]
        │
        ├── File upload: drag-and-drop or click
        │     └── Validated: MIME type check, max size check
        │
        ├── Text entry: TipTap editor
        │
        └── URL link: text input with preview
        │
        ▼
[Click "Submit Assignment"]
        │
        ├── Before due_date → normal submission
        ├── Within grace_period_hours → no penalty
        └── After grace period → is_late = TRUE
              late_days calculated
              late_penalty = late_days × late_penalty_pct_per_day
        │
        ▼
[POST /assignments/{id}/submit]
        │
        ├── Plagiarism check enabled?
        │     └── YES → background job: compare vs. past submissions
        │               plagiarism_pct + plagiarism_report stored
        │               if > threshold → auto-flag for instructor
        │
        ├── Peer review enabled?
        │     └── YES → randomly assign N peers (not the submitter)
        │               peer_reviews rows created
        │               notification sent to assigned peers
        │
        └── AI grading enabled?
              └── YES → background job: Gemini grades with rubric
                        ai_score + ai_feedback + ai_confidence stored
        │
        ▼
[Instructor opens Gradebook]
        │
        ├── Sees submission with:
        │     ├── plagiarism_pct (highlighted if flagged)
        │     ├── AI suggested score (if enabled)
        │     └── peer review scores (averaged)
        │
        ├── Instructor clicks rubric cells to score
        │     └── Total auto-calculated
        │
        ├── Writes feedback text
        │
        ├── AI grading present:
        │     ├── "Accept AI Grade" → ai_accepted = TRUE, score = ai_score
        │     ├── "Modify" → instructor adjusts score
        │     └── "Reject" → instructor grades from scratch
        │
        └── Clicks "Post Grade"
              │  PUT /submissions/{id}/grade
              │  audit_log entry
              │  notification sent to student
              ▼
        [Student notified: "Your assignment has been graded"]
              │
        [Student sees: score, rubric breakdown, written feedback]
              │
        [Grades table updated; weighted average recalculated]
              │
        [Badge check: submit_early criteria if applicable]
```

---

### 18.5 AI Tutor Chat Flow

```
[Student in Lesson Viewer]
        │
        ├── Clicks floating "AI Tutor" button (bottom-right)
        │
        ▼
[AI Tutor overlay opens (or navigates to /ai-tutor)]
        │
        ├── System loads:
        │     ├── Course context (title, module names, lesson summaries)
        │     └── Conversation history for this course (GET /ai/conversations/{course_id})
        │
        ▼
[Student types question]
        │  e.g. "Can you explain what a closure is in JavaScript?"
        │
        ▼
[POST /ai/chat → SSE stream begins]
        │
        │  Backend:
        │  1. Fetch conversation from ai_conversations
        │  2. Build system prompt with course context
        │  3. Append user message to history
        │  4. model.sendMessageStream() → Gemini 1.5 Pro
        │  5. Stream chunks to frontend via SSE
        │
        ▼
[Frontend SSE handler:]
        │
        ├── data: {"chunk": "A closure is..."} → append to chat bubble
        ├── data: {"chunk": " a function that..."} → continue appending
        ├── (character-by-character reveal animation)
        │
        └── data: {"done": true, "cited_lessons": ["les_038"]}
              │
              ├── Cited lesson pills appear below AI response
              │     └── Click → navigate to that lesson
              │
              └── Token count appended to conversation record
        │
        ▼
[Student reads response]
        │
        ├── If code block: syntax highlighted, copy button
        ├── If math: KaTeX rendered inline
        │
        ├── Student can click "Generate Quiz from this" button
        │     └── POST /ai/generate-quiz (from conversation context)
        │
        └── Student types follow-up question
              └── (cycle repeats, full history sent each time)
        │
        ▼
[Instructor side: anonymized conversation review]
        │  GET /admin/ai-conversations/{course_id}
        │  Names replaced with "Student A", "Student B"
        │  Useful for identifying common confusion points
```

---

### 18.6 At-Risk Detection Workflow

```
[Vercel Cron: every night at 2:00 AM UTC]
        │
        ▼
[For each active course + enrollment:]
        │
        ├── Pull student engagement data:
        │     ├── days_inactive = NOW - last_accessed_at
        │     ├── completion_pct = lessons_completed / lessons_total
        │     ├── quiz_avg = AVG(quiz_attempts.score_pct) WHERE course
        │     ├── forum_posts = COUNT(forum_replies) WHERE week
        │     └── on_time_pct = submitted_on_time / total_assignments
        │
        ▼
[Build AT_RISK_PROMPT with student data]
        │
        ▼
[POST to Gemini → response JSON:]
        │  {
        │    "risk_score": 74,
        │    "risk_level": "high",
        │    "top_factors": [
        │      {"factor": "inactivity", "description": "No login in 8 days"},
        │      {"factor": "quiz_performance", "description": "35% avg score"},
        │      {"factor": "completion", "description": "Only 12% lessons done"}
        │    ],
        │    "suggested_intervention": "Personal message + recommended review lessons",
        │    "email_subject": "We miss you in [Course Name]",
        │    "email_body": "Hi [Name], we noticed..."
        │  }
        │
        ▼
[UPSERT into at_risk_flags table]
        │
        ├── risk_level = "high" AND intervention_sent = FALSE?
        │     └── Send auto-email (email_service.py)
        │           intervention_sent = TRUE
        │
        ├── Admin/Instructor dashboard shows:
        │     └── "3 students at high risk" badge → click → full list
        │           Per student: risk score bar, top 3 factors, "Send Message" CTA
        │
        └── Instructor clicks "Intervene" → opens DM thread with student
```

---

### 18.7 Certificate Issuance Flow

```
[Student completes final required lesson]
        │
        ▼
[course_progress: percent_complete = 100%]
        │
        ▼
[Background trigger: check certificate eligibility]
        │
        ├── All required modules complete? ✓
        ├── Final grade ≥ passing_grade? ✓  (e.g., 70%)
        │
        ▼
[Certificate eligible → generate PDF]
        │
        │  cert_service.py (ReportLab):
        │  ├── Dark luxury template (1100×850px canvas)
        │  ├── Embed Clash Display font
        │  ├── Student name: Clash Display 60px, centered
        │  ├── "has successfully completed" body text
        │  ├── Course name: Clash Display 36px, gold color
        │  ├── Completion date + instructor name
        │  ├── Vanguard CMS logo (top-right)
        │  ├── LightBeam accent border (violet → cyan gradient)
        │  ├── Verification UUID (bottom-left, mono font)
        │  └── QR code linking to /verify/{code} (bottom-right)
        │
        ▼
[PDF saved to storage → path stored in certificates.certificate_url]
        │
        ▼
[Notification sent: "🎓 Your certificate is ready!"]
        │
        ├── In-app notification
        ├── Email with PDF attached
        └── Activity feed item (public, if opted in)
        │
        ▼
[Student visits /certificates]
        │
        ├── Certificate card shown with course thumbnail
        ├── "Download PDF" button (lime)
        ├── "Share on LinkedIn" button → pre-filled post
        └── "View Verified Certificate" → /verify/{code}
        │
        ▼
[Public verify page /verify/{code}]
        │  No login required
        ├── Student name
        ├── Course name
        ├── Issued date
        ├── Issuing institution (tenant name)
        └── "Certificate is authentic ✓" confirmation badge
```

---

### 18.8 Live Session Workflow

```
[Instructor creates live session]
        │
        ▼
[POST /courses/{id}/live-sessions]
        │  title, scheduled_at, duration, provider: 'zoom'
        │
        ├── Backend: Zoom API → create meeting
        │     meeting_id, join_url, password stored
        │
        ├── Google Calendar API → create event for instructor
        │
        └── Notifications sent to all enrolled students
              (in-app + email with meeting link)
        │
        ▼
[15 minutes before session:]
        │  Vercel Cron job fires
        ├── In-app notification: "Live session starting in 15 minutes"
        ├── Slack/Discord webhook (if configured)
        └── Push notification (PWA/FCM)
        │
        ▼
[Instructor clicks "Start Session"]
        │  POST /live-sessions/{id}/start
        │  status → 'live'
        │  LiveBadge appears on course page (pulsing red dot)
        │
        ▼
[Session in progress]
        │
        ├── Instructor creates live poll:
        │     POST /live-sessions/{id}/polls
        │     Students see poll overlay → vote → real-time results (WebSocket)
        │
        ├── Instructor opens whiteboard (Excalidraw embed)
        │     Students can draw (if instructor grants permission)
        │
        └── Q&A mode: students submit questions (upvote ordering)
        │
        ▼
[Instructor clicks "End Session"]
        │  POST /live-sessions/{id}/end
        │  status → 'ended'
        │  Whiteboard screenshot saved
        │
        ▼
[Zoom webhook: recording.completed]
        │  recording_url stored in DB
        │  New Video lesson created (type: 'video')
        │     title: "Recording: [Session Title]"
        │     content_url: recording_url
        │  Enrolled students notified: "Recording available"
```

---

### 18.9 Payment & Enrollment Flow

```
[Student on Course Detail page (paid course)]
        │
        ▼
[Clicks LightBeamButton "Enroll for $49"]
        │
        ├── Has coupon code? → enter in coupon field
        │     POST /coupons/validate → {valid: true, discount: "10%", final: 44.10}
        │     Coupon details shown below price
        │
        ▼
[Click "Complete Purchase" (LightBeamButton)]
        │
        ▼
[POST /checkout/session]
        │  {course_id, coupon_id?}
        │
        ├── Backend:
        │     stripe.checkout.sessions.create({
        │       line_items: [{price: stripe_price_id, quantity: 1}],
        │       discounts: [{coupon: stripe_coupon_id}],  (if coupon)
        │       success_url: /checkout/verify?session_id={CHECKOUT_SESSION_ID},
        │       cancel_url: /courses/{id}
        │     })
        │
        ▼
[Redirect to Stripe Checkout page]
        │  Student enters card details (Stripe Elements)
        │
        ▼
[Payment succeeds on Stripe side]
        │
        ├── Stripe → our webhook: payment_intent.succeeded
        │     POST /webhooks/stripe
        │     ├── Verify signature (HMAC)
        │     ├── Create payment record (status: 'succeeded')
        │     ├── Calculate revenue split:
        │     │     platform_revenue = amount × (platform_pct / 100)
        │     │     instructor_revenue = amount × (instructor_pct / 100)
        │     ├── Generate invoice PDF (ReportLab)
        │     │     INV-{YEAR}-{sequential_number}
        │     └── Coupon uses_count++
        │
        └── Student redirected to: /checkout/verify?session_id=...
              POST /checkout/verify
              ├── Verify session with Stripe
              ├── Create enrollment record
              ├── Create course_progress record (0%)
              └── Redirect to course page with "Welcome!" toast
        │
        ▼
[Monthly payout job (1st of month):]
        │
        ├── For each instructor with unpaid balance ≥ $50:
        │     ├── Calculate period_start → period_end revenue
        │     ├── stripe.transfers.create → instructor Stripe Connect account
        │     ├── Create payout record (status: 'paid')
        │     └── Send payout summary email to instructor
```

---

## 19. Error Handling Specifications

### 19.1 Frontend Error Handling

```typescript
// utils/api.ts — Global error handling

class APIError extends Error {
  constructor(public status: number, public body: { detail: string; code?: string }) {
    super(body.detail);
  }
}

// Error → Toast mapping
const ERROR_MESSAGES: Record<number, string> = {
  400: 'Invalid request. Please check your input.',
  401: 'Session expired. Please log in again.',
  403: 'You don\'t have permission to do that.',
  404: 'Not found.',
  409: 'Conflict — this resource already exists.',
  422: 'Validation error. Please check all fields.',
  429: 'Too many requests. Please slow down.',
  500: 'Server error. We\'re working on it.',
  503: 'Service temporarily unavailable.',
};

function handleAPIError(error: APIError): void {
  const message = error.body.detail || ERROR_MESSAGES[error.status] || 'An error occurred.';
  showToast({ type: 'error', message, duration: 5000 });
  
  if (error.status === 401) {
    auth.clearTokens();
    router.navigate('/login');
  }
}
```

### 19.2 AI Graceful Degradation

```typescript
// lib/ai/safe-call.ts
import { model } from "@/lib/ai/gemini";

export async function safeAiCall<T>(
  prompt: string,
  fallback: T
): Promise<T & { _ai_error?: string }> {
  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, "").trim();
    return JSON.parse(text) as T;
  } catch (err: any) {
    if (err?.status === 429) {
      console.warn("Gemini rate limit hit");
      return { ...fallback, _ai_error: "rate_limited" };
    }
    if (err?.code === "ECONNREFUSED" || err?.code === "ENOTFOUND") {
      console.error("Gemini API unreachable");
      return { ...fallback, _ai_error: "connection_failed" };
    }
    console.error("AI call failed:", err);
    return { ...fallback, _ai_error: String(err) };
  }
}

// Frontend shows: "AI features temporarily unavailable"
// when response contains _ai_error field
```

### 19.3 Request Validation (Zod)

```typescript
// lib/schemas/course.ts
import { z } from "zod";

export const CreateCourseSchema = z
  .object({
    title: z
      .string()
      .min(1, "Title cannot be empty")
      .max(200, "Title must be under 200 characters")
      .transform((v) => v.trim()),
    description: z.string().max(2000).optional(),
    pricing_type: z.enum(["free", "one_time", "subscription", "bundle"]),
    price: z.number().min(0).default(0),
  })
  .refine(
    (data) => data.pricing_type === "free" || data.price > 0,
    { message: "Price must be > 0 for paid courses", path: ["price"] }
  );

// In a route handler:
const parsed = CreateCourseSchema.safeParse(await req.json());
if (!parsed.success) {
  return Response.json({ error: parsed.error.flatten() }, { status: 422 });
}
// Next.js returns 422 with Zod field-level error detail
// Frontend: per-field inline error messages
```

### 19.4 Standard API Error Response Format

```json
{
  "detail": "Human-readable error message",
  "code": "MACHINE_READABLE_CODE",
  "field": "email",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

---

## 20. Testing Strategy

### 20.1 Backend Tests (Jest / Vitest)

```
tests/
├── unit/
│   ├── auth.test.ts          ← session validation, OTP, Supabase Auth
│   ├── ai-prompts.test.ts    ← prompt building, response parsing
│   ├── code-runner.test.ts   ← Judge0 integration, timeout handling
│   ├── cert-service.test.ts  ← PDF generation (pdf-lib)
│   └── payment.test.ts       ← revenue split calculation
├── integration/
│   ├── enrollment-flow.test.ts ← Full enroll → progress → complete
│   ├── quiz-flow.test.ts       ← Create quiz → attempt → submit → grade
│   ├── assignment-flow.test.ts ← Create → submit → AI grade → review
│   └── webhook-flow.test.ts    ← Stripe webhook → enrollment
└── setup.ts                    ← mock Supabase client, mock Gemini, test env
```

**Key test patterns:**

```typescript
// setup.ts
import { vi } from "vitest";

// Mock Gemini SDK for deterministic AI tests
vi.mock("@google/generative-ai", () => ({
  GoogleGenerativeAI: vi.fn(() => ({
    getGenerativeModel: vi.fn(() => ({
      generateContent: vi.fn().mockResolvedValue({
        response: { text: () => '{"risk_score": 45, "risk_level": "medium"}' },
      }),
      startChat: vi.fn(() => ({
        sendMessageStream: vi.fn().mockResolvedValue({
          stream: (async function* () { yield { text: () => "Hello student!" }; })(),
        }),
      })),
    })),
  })),
}));

// Mock Supabase client
vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(() => mockSupabaseClient),
}));

// Example test
it("auto-submits quiz after 3 tab switches", async () => {
  const attempt = await POST("/api/v1/quizzes/q1/attempts", { userId: "u1" });

  for (let i = 0; i < 3; i++) {
    await PUT(`/api/v1/quizzes/q1/attempts/${attempt.id}`, { tab_switch: true });
  }

  const result = await GET(`/api/v1/quiz-attempts/${attempt.id}`);
  expect(result.status).toBe("flagged");
  expect(result.tab_switches).toBe(3);
});
```

### 20.2 Frontend Tests (Vitest + Playwright)

```
tests/
├── unit/
│   ├── auth.test.ts          ← Supabase Auth helpers, session guards
│   ├── prompts.test.ts       ← Prompt builder function output
│   └── api.test.ts           ← Error handling, Supabase client calls
└── e2e/ (Playwright)
    ├── auth.spec.ts           ← Registration, login, logout, Google OAuth
    ├── enrollment.spec.ts     ← Enroll, progress, complete
    ├── quiz.spec.ts           ← Take quiz, timer, submit
    └── ai-tutor.spec.ts       ← Send message, receive stream (SSE)
```

### 20.3 Performance Testing

```bash
# k6 load test example
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 100 },   // ramp to 100 users
    { duration: '1m',  target: 500 },   // ramp to 500 users
    { duration: '30s', target: 0 },     // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'],   // 95% requests < 300ms
    http_req_failed: ['rate<0.01'],     // < 1% errors
  },
};

export default function () {
  const res = http.get('https://api.vanguard.app/v1/courses');
  check(res, { 'status was 200': (r) => r.status === 200 });
}
```

---

## 21. Database Indexes

Critical indexes for query performance:

```sql
-- Auth (login lookup)
CREATE INDEX idx_users_tenant_email ON users(tenant_id, email);
CREATE INDEX idx_users_provider_id ON users(provider, provider_id);
CREATE INDEX idx_refresh_tokens_hash ON refresh_tokens(token_hash);

-- Courses
CREATE INDEX idx_courses_tenant_status ON courses(tenant_id, status);
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_courses_category ON courses(category_id);
CREATE INDEX idx_lessons_module ON lessons(module_id, sort_order);
CREATE INDEX idx_modules_course ON modules(course_id, sort_order);

-- Enrollments & Progress
CREATE INDEX idx_enrollments_user ON enrollments(user_id, status);
CREATE INDEX idx_enrollments_course ON enrollments(course_id, status);
CREATE INDEX idx_lesson_progress_user ON lesson_progress(user_id, lesson_id);
CREATE INDEX idx_course_progress_user ON course_progress(user_id, course_id);

-- Assessments
CREATE INDEX idx_quiz_attempts_user ON quiz_attempts(user_id, quiz_id);
CREATE INDEX idx_submissions_assignment ON submissions(assignment_id, status);
CREATE INDEX idx_submissions_user ON submissions(user_id);
CREATE INDEX idx_grades_user_course ON grades(user_id, course_id);

-- Communication
CREATE INDEX idx_messages_sender ON messages(sender_id, recipient_id);
CREATE INDEX idx_messages_recipient ON messages(recipient_id, is_read);
CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_forum_threads_course ON forum_threads(course_id, created_at DESC);
CREATE INDEX idx_forum_replies_thread ON forum_replies(thread_id, created_at);

-- Gamification
CREATE INDEX idx_points_ledger_user ON points_ledger(user_id, created_at DESC);
CREATE INDEX idx_leaderboard_tenant_period ON leaderboard(tenant_id, period, total_points DESC);
CREATE INDEX idx_activity_feed_user ON activity_feed(user_id, created_at DESC);
CREATE INDEX idx_activity_feed_tenant ON activity_feed(tenant_id, is_public, created_at DESC);

-- AI
CREATE INDEX idx_ai_conversations_user_course ON ai_conversations(user_id, course_id);
CREATE INDEX idx_at_risk_flags_course ON at_risk_flags(course_id, risk_level);
CREATE INDEX idx_content_embeddings_resource ON content_embeddings(resource_type, resource_id);

-- Payments
CREATE INDEX idx_payments_user ON payments(user_id, created_at DESC);
CREATE INDEX idx_payments_status ON payments(status, created_at);
CREATE INDEX idx_coupons_tenant_code ON coupons(tenant_id, code);

-- Audit
CREATE INDEX idx_audit_logs_tenant ON audit_logs(tenant_id, created_at DESC);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id, created_at DESC);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
```

---

## 22. Email Templates

### 22.1 Email Types & Triggers

| Email | Trigger | Recipient |
|-------|---------|-----------|
| Welcome + Verify | Registration | Student |
| Password Reset OTP | Forgot password | Any user |
| Enrollment Confirmation | Successful enrollment | Student |
| Grade Posted | Instructor grades submission | Student |
| Assignment Due Soon | 48h + 24h before due_date | Student |
| Live Session Reminder | 15min before scheduled_at | All enrolled |
| Recording Available | Zoom webhook: recording.completed | All enrolled |
| Certificate Ready | Course completion | Student |
| Badge Earned | Badge criterIa met | Student |
| At-Risk Intervention | Nightly at-risk job (high risk) | Student |
| Peer Review Assigned | Assignment peer review setup | Student (reviewer) |
| Mentorship Match | AI matching accepted | Both parties |
| Office Hours Confirmation | Booking created | Student + Instructor |
| Payment Receipt | payment_intent.succeeded | Student |
| Compliance Reminder | 7d / 3d / 1d before deadline | Student |
| Waitlist Promotion | Spot opens | Student (waitlisted) |
| Announcement | Admin/Instructor posts | Filtered recipients |

### 22.2 Email Service

```typescript
// lib/email/send.ts
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
}): Promise<boolean> {
  try {
    await resend.emails.send({
      from: "Vanguard CMS <noreply@vanguard.app>",
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      attachments: opts.attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
      })),
    });
    return true;
  } catch (err) {
    console.error("Email send failed:", err);
    return false;
  }
}

// Usage — certificate ready:
await sendEmail({
  to: student.email,
  subject: "Your certificate is ready! 🎓",
  html: renderCertificateEmail({ studentName: student.name, courseTitle: course.title, certUrl }),
  attachments: [{ filename: "certificate.pdf", content: pdfBuffer, contentType: "application/pdf" }],
});
```

---

## 23. Realtime Protocol (Supabase Realtime)

### 23.1 Realtime Channels

| Channel Pattern | Purpose | Auth |
|----------------|---------|------|
| `study-group:{group_id}` | Study group chat | Member via RLS |
| `collab:{lesson_id}` | Collaborative notes | Enrolled via RLS |
| `dm:{user_id}` | Direct messaging | Self via RLS |
| `poll:{session_id}` | Live poll results | Enrolled via RLS |
| `notifications:{user_id}` | Push notifications | Self via RLS |

### 23.2 Message Protocol

```typescript
// All Supabase Realtime broadcast messages follow this structure:
interface RealtimeMessage {
  type: "chat" | "note_update" | "cursor" | "poll_result" | "notification" | "ping";
  payload: Record<string, unknown>;
  sender_id?: string;
  timestamp: string;
}

// Study group chat message:
{ type: "chat", payload: { content: "Hey!", file_url: null }, sender_id: "usr_123", timestamp: "..." }

// Collaborative notes cursor:
{ type: "cursor", payload: { position: 452, user_name: "Riya", color: "#c4ff00" } }

// Poll result update:
{ type: "poll_result", payload: { option_A: 12, option_B: 5, total: 17 } }
```

### 23.3 Realtime Client (replaces WebSocket manager)

```typescript
// Supabase Realtime handles connection management, multiplexing, and auth automatically.
// No backend WebSocket manager (ws/manager.py) needed.

// Broadcast to channel from a route handler (server-side):
const supabase = createClient(); // uses SERVICE_ROLE_KEY for server broadcast
await supabase.channel(`study-group:${groupId}`)
  .send({ type: "broadcast", event: "chat", payload: { content, sender_id: user.id } });

// Subscribe in a Client Component (see §12.5 for full example):
const channel = supabase.channel(`study-group:${groupId}`)
  .on("broadcast", { event: "chat" }, ({ payload }) => setMessages((prev) => [...prev, payload]))
  .subscribe();
```

---

## 24. Notification System

### 24.1 Notification Events & Data Payloads

```typescript
// lib/notifications/events.ts

export const NOTIFICATION_EVENTS = {
  grade_posted: {
    title: "Grade Posted",
    body: (ctx: any) => `Your ${ctx.assignment_title} has been graded: ${ctx.score}/${ctx.max_score}`,
    link: "/gradebook",
    channels: ["in_app", "email", "push"],
  },
  deadline_approaching: {
    title: "Deadline Approaching",
    body: (ctx: any) => `${ctx.assignment_title} is due in ${ctx.hours} hours`,
    link: (ctx: any) => `/assignments/${ctx.assignment_id}`,
    channels: ["in_app", "email", "push"],
  },
  live_session_starting: {
    title: "Live Session Starting Soon",
    body: (ctx: any) => `"${ctx.session_title}" starts in 15 minutes`,
    link: (ctx: any) => ctx.meeting_url,
    channels: ["in_app", "push"],
  },
  badge_earned: {
    title: "Badge Earned! 🏅",
    body: (ctx: any) => `You earned the "${ctx.badge_name}" badge`,
    link: "/achievements",
    channels: ["in_app"],
  },
  certificate_ready: {
    title: "Certificate Ready! 🎓",
    body: (ctx: any) => `Your certificate for "${ctx.course_title}" is ready to download`,
    link: "/certificates",
    channels: ["in_app", "email"],
  },
  mentorship_match: {
    title: "New Mentorship Match",
    body: (ctx: any) => `${ctx.mentor_name} wants to be your mentor`,
    link: "/mentorship",
    channels: ["in_app", "email"],
  },
  peer_review_assigned: {
    title: "Peer Review Assigned",
    body: (ctx: any) => `You have a peer review to complete for "${ctx.course_title}"`,
    link: "/peer-reviews",
    channels: ["in_app", "email"],
  },
  waitlist_promoted: {
    title: "Spot Available! ⚡",
    body: (ctx: any) => `A spot opened in "${ctx.course_title}". Enroll within 48 hours.`,
    link: (ctx: any) => `/courses/${ctx.course_id}`,
    channels: ["in_app", "email", "push"],
  },
} as const;

export async function sendNotification(userId: string, event: keyof typeof NOTIFICATION_EVENTS, ctx: any) {
  const supabase = createAdminClient(); // uses SERVICE_ROLE_KEY
  const config = NOTIFICATION_EVENTS[event];
  const title = config.title;
  const body = config.body(ctx);
  const link = typeof config.link === "function" ? config.link(ctx) : config.link;

  const { data: prefs } = await supabase.from("notification_preferences")
    .select("*").eq("user_id", userId).single();

  // In-app: insert to notifications table → Supabase Realtime delivers to client
  if (prefs?.[`${event}_in_app`] !== false) {
    await supabase.from("notifications").insert({ user_id: userId, event, title, body, link });
  }

  // Email via Resend
  if (prefs?.[`${event}_email`] !== false && config.channels.includes("email")) {
    const { data: user } = await supabase.from("users").select("email").eq("id", userId).single();
    if (user) await sendEmail({ to: user.email, subject: title, html: renderNotificationEmail({ title, body, link }) });
  }

  // Push (FCM — optional)
  if (prefs?.[`${event}_push`] !== false && config.channels.includes("push")) {
    const { data: user } = await supabase.from("users").select("fcm_token").eq("id", userId).single();
    if (user?.fcm_token) await sendFcmPush(user.fcm_token, title, body, link);
  }
}
```

---

## 25. Accessibility Implementation Guide

### 25.1 Component-Level Requirements

```typescript
// Modal component — full keyboard + screen reader support
export function Modal({ isOpen, onClose, title, children }) {
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Trap focus inside modal when open
  useEffect(() => {
    if (!isOpen) return;
    const focusable = modalRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    (focusable?.[0] as HTMLElement)?.focus();
  }, [isOpen]);
  
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);
  
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      ref={modalRef}
      hidden={!isOpen}
    >
      <h2 id="modal-title">{title}</h2>
      {children}
      <button aria-label="Close dialog" onClick={onClose}>×</button>
    </div>
  );
}

// Form error announcement
<span
  role="alert"
  aria-live="assertive"
  className={error ? 'visible' : 'sr-only'}
>
  {error}
</span>

// Skip link (first element in body)
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

// Color status indicators — always icon + color, never color alone
<span className={`status-badge status-${status}`} aria-label={`Status: ${status}`}>
  <Icon name={STATUS_ICONS[status]} aria-hidden="true" />
  {status}
</span>
```

### 25.2 Colorblind Mode (CSS Filters)

```css
/* Applied to <html> element via JS when colorblind_mode setting changes */

[data-colorblind="deuteranopia"] {
  filter: url('#deuteranopia-filter');
}
[data-colorblind="protanopia"] {
  filter: url('#protanopia-filter');
}
[data-colorblind="tritanopia"] {
  filter: url('#tritanopia-filter');
}
[data-colorblind="monochromacy"] {
  filter: grayscale(100%);
}

/* SVG filter definitions (in index.html, hidden) */
<svg aria-hidden="true" style="position:absolute;width:0;height:0">
  <defs>
    <filter id="deuteranopia-filter">
      <feColorMatrix type="matrix" values="
        0.625 0.375 0     0 0
        0.70  0.30  0     0 0
        0     0.30  0.70  0 0
        0     0     0     1 0"/>
    </filter>
    <filter id="protanopia-filter">
      <feColorMatrix type="matrix" values="
        0.567 0.433 0     0 0
        0.558 0.442 0     0 0
        0     0.242 0.758 0 0
        0     0     0     1 0"/>
    </filter>
  </defs>
</svg>
```

### 25.3 Reading Mode Implementation

```typescript
// components/ui/ReadingMode.ts
export function toggleReadingMode(enabled: boolean): void {
  document.body.classList.toggle('reading-mode', enabled);
}

/* reading-mode CSS */
body.reading-mode .sidebar,
body.reading-mode .header,
body.reading-mode .lesson-sidebar,
body.reading-mode .lesson-nav-bottom {
  display: none !important;
}

body.reading-mode .lesson-content-area {
  max-width: 720px;
  margin: 0 auto;
  padding: var(--spacing-3xl) var(--spacing-xl);
}

/* Font size controls */
[data-font-size="sm"] .lesson-content { font-size: 0.875rem; line-height: 1.6; }
[data-font-size="md"] .lesson-content { font-size: 1rem;     line-height: 1.7; }
[data-font-size="lg"] .lesson-content { font-size: 1.125rem; line-height: 1.8; }
[data-font-size="xl"] .lesson-content { font-size: 1.25rem;  line-height: 1.9; }

/* OpenDyslexic font option */
[data-font="opendyslexic"] .lesson-content {
  font-family: 'OpenDyslexic', sans-serif;
  letter-spacing: 0.05em;
  word-spacing: 0.15em;
}
```

---

## 26. SCORM & xAPI Implementation

### 26.1 SCORM Package Handler

```typescript
// app/api/v1/lessons/scorm/route.ts
import { createClient } from "@/lib/supabase/server";
import { parseStringPromise } from "xml2js";

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const lessonId = formData.get("lesson_id") as string;

  // 1. Upload zip to Supabase Storage
  const { data: stored } = await supabase.storage
    .from("scorm")
    .upload(`${user.id}/${lessonId}.zip`, file, { contentType: "application/zip" });

  // 2. Parse imsmanifest.xml (extracted from zip in browser via JSZip, or server-side)
  //    The client sends the manifest XML text alongside the zip upload
  const manifestXml = formData.get("manifest_xml") as string;
  const manifest = await parseStringPromise(manifestXml);

  // 3. Extract launch file + SCORM version
  const resource = manifest?.manifest?.resources?.[0]?.resource?.[0];
  const entryPoint = resource?.["$"]?.href ?? "index.html";
  const version = manifestXml.includes("SCORM 1.2") ? "1.2" : "2004";

  // 4. Update lesson with SCORM metadata
  await supabase.from("lessons").update({
    scorm_version: version,
    scorm_entry_point: entryPoint,
    scorm_package_url: stored?.path,
  }).eq("id", lessonId);

  return Response.json({ version, entry_point: entryPoint });
}
```

### 26.2 Local LRS Endpoint (xAPI)

```typescript
// app/api/xapi/statements/route.ts
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const lessonId = searchParams.get("lesson_id");
  if (!lessonId) return Response.json({ error: "lesson_id required" }, { status: 400 });

  const statement = await req.json();
  const verb = statement?.verb?.id ?? "";
  const result = statement?.result ?? {};

  // Map xAPI verbs to lesson progress
  if (verb.includes("completed") || verb.includes("passed")) {
    const scorePct = (result?.score?.scaled ?? 0) * 100;
    await supabase.from("lesson_progress").upsert({
      user_id: user.id, lesson_id: lessonId,
      is_completed: true, watch_percentage: scorePct,
    });
  }

  return Response.json({ status: "received" });
}
```

---

## 27. Multilingual Content Architecture

### 27.1 next-intl Setup

```typescript
// i18n.ts (root)
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`./messages/${locale}.json`)).default,
}));

// Usage in Server Components:
import { useTranslations } from "next-intl";
export default function EnrollButton() {
  const t = useTranslations("course");
  return <button>{t("enroll_now")}</button>;
  // → "Enroll Now" / "अभी नामांकन करें" / "Inscribirse ahora"
}
```

### 27.2 Translation File Structure

```
messages/                           ← next-intl message files (root level)
├── en.json     ← English (all namespaces merged)
├── hi.json     ← Hindi
├── es.json     ← Spanish
└── fr.json     ← French
```

### 27.3 Per-Lesson Content Translation

```typescript
// lib/i18n/lesson-content.ts
export async function getLessonContent(lessonId: string, userLanguage: string) {
  const supabase = createClient();

  // Try user's preferred language first
  const { data: translation } = await supabase
    .from("content_translations")
    .select("translated_data, language")
    .eq("entity_type", "lesson")
    .eq("entity_id", lessonId)
    .eq("language", userLanguage)
    .single();

  if (translation) {
    return { ...JSON.parse(translation.translated_data), _translated: true, _language: userLanguage };
  }

  // Fall back to original lesson content
  const { data: lesson } = await supabase.from("lessons").select("*").eq("id", lessonId).single();
  return { ...lesson, _translated: false, _language: lesson?.language ?? "en" };
}
```

---

## 28. Mobile / PWA Specification

### 28.1 Service Worker (Offline)

```typescript
// service-worker.ts
const CACHE_VERSION = 'v2.0.0';
const STATIC_CACHE  = `vanguard-static-${CACHE_VERSION}`;
const LESSON_CACHE  = `vanguard-lessons-${CACHE_VERSION}`;

// Cache static assets on install
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(STATIC_CACHE).then(cache => cache.addAll([
      '/', '/dashboard', '/courses',
      '/styles/tokens.css', '/styles/base.css',
      '/fonts/ClashDisplay-Bold.woff2',
      '/fonts/Satoshi-Regular.woff2',
    ]))
  );
});

// Network-first for API, cache-first for static
self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('/api/')) {
    e.respondWith(networkFirst(e.request));
  } else {
    e.respondWith(cacheFirst(e.request));
  }
});

// Offline quiz sync
self.addEventListener('sync', (e) => {
  if (e.tag === 'quiz-answers-sync') {
    e.waitUntil(syncPendingQuizAnswers());
  }
});
```

### 28.2 PWA Manifest

```json
{
  "name": "Vanguard CMS",
  "short_name": "Vanguard",
  "description": "Luxury AI-powered Learning Management System",
  "start_url": "/dashboard",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#c4ff00",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "shortcuts": [
    { "name": "My Courses", "url": "/courses", "icons": [{"src": "/icons/courses.png", "sizes": "96x96"}] },
    { "name": "AI Tutor",   "url": "/ai-tutor", "icons": [{"src": "/icons/ai.png",      "sizes": "96x96"}] }
  ],
  "categories": ["education", "productivity"],
  "lang": "en",
  "orientation": "portrait-primary"
}
```

### 28.3 Offline Download Flow (IndexedDB)

```typescript
// utils/storage.ts — Offline lesson downloads
import { openDB } from 'idb';

const db = await openDB('vanguard-offline', 1, {
  upgrade(db) {
    db.createObjectStore('lessons', { keyPath: 'id' });
    db.createObjectStore('quiz-answers', { keyPath: 'attempt_id' });
  },
});

export async function downloadCourseOffline(courseId: string): Promise<void> {
  const course = await api.get(`/courses/${courseId}`);
  const lessons = await api.get(`/courses/${courseId}/modules`);
  
  // Store lesson content in IndexedDB
  for (const module of lessons) {
    for (const lesson of module.lessons) {
      if (lesson.type === 'text') {
        await db.put('lessons', { id: lesson.id, content: lesson.content_text, type: 'text' });
      }
      // Video: cache to Cache API (blob)
      if (lesson.type === 'video' && lesson.content_url) {
        const res = await fetch(lesson.content_url);
        const cache = await caches.open(LESSON_CACHE);
        await cache.put(lesson.content_url, res);
        await db.put('lessons', { id: lesson.id, content_url: lesson.content_url, type: 'video' });
      }
    }
  }
  
  showToast({ type: 'success', message: `"${course.title}" downloaded for offline use` });
}

export async function savePendingQuizAnswer(attemptId: string, answers: object): Promise<void> {
  await db.put('quiz-answers', { attempt_id: attemptId, answers, timestamp: Date.now() });
  // Register background sync when online
  await navigator.serviceWorker.ready.then(sw => sw.sync.register('quiz-answers-sync'));
}
```

---

## 29. Revenue & Business Model

### 29.1 Platform Revenue Streams

| Stream | Model | Default Split |
|--------|-------|-------------|
| Course sales (one-time) | Marketplace | 30% platform / 70% instructor |
| Subscription plans | SaaS | 100% platform |
| Enterprise tenant licensing | B2B SaaS | $X/month per tenant |
| Bundle sales | Marketplace | 30% platform / 70% instructor |
| Platform Pro subscription (students) | SaaS | 100% platform |

### 29.2 Tenant Pricing Tiers

| Tier | Users | Storage | AI Calls/Month | Price |
|------|-------|---------|---------------|-------|
| Free | 50 | 5 GB | 1,000 | $0 |
| Starter | 200 | 20 GB | 10,000 | $49/mo |
| Growth | 1,000 | 100 GB | 50,000 | $199/mo |
| Enterprise | Unlimited | Unlimited | Unlimited | Custom |

### 29.3 Instructor Payout Process

```
Monthly (1st of month):
  1. Query all payments in period for instructor's courses
  2. Calculate: gross × (instructor_pct / 100)
  3. Subtract: Stripe fees (2.9% + $0.30 per transaction)
  4. Net payout if ≥ $50 threshold
  5. stripe.transfers.create({
       amount: net_payout_cents,
       currency: 'usd',
       destination: instructor.stripe_connect_account
     })
  6. Send payout summary email with itemized breakdown
  7. Store in payouts table (status: 'paid')
```

---

## 30. Security Implementation Details

### 30.1 Rate Limiting Strategy

```typescript
// lib/security/rate-limit.ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const redis = Redis.fromEnv();

export const limiters = {
  // Unauthenticated endpoints: 100 req/min per IP
  public: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(100, "1 m") }),
  // Authenticated endpoints: 1000 req/min per user
  auth: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(1000, "1 m") }),
  // AI endpoints: 30 req/min per user
  ai: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(30, "1 m") }),
  // Login / forgot-password: 10 req/min per IP
  login: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(10, "1 m") }),
};

export async function rateLimit(limiter: Ratelimit, identifier: string) {
  const { success, limit, remaining, reset } = await limiter.limit(identifier);
  if (!success) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": String(limit),
          "X-RateLimit-Remaining": String(remaining),
          "X-RateLimit-Reset": String(reset),
        },
      }
    );
  }
  return null; // no rate limit hit
}
```

```typescript
// Usage in a route handler:
// app/api/v1/ai/chat/route.ts
import { limiters, rateLimit } from "@/lib/security/rate-limit";
import { headers } from "next/headers";

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const identifier = user?.id ?? headers().get("x-forwarded-for") ?? "anonymous";
  const limiterToUse = user ? limiters.ai : limiters.public;
  const limited = await rateLimit(limiterToUse, identifier);
  if (limited) return limited;

  // ... rest of handler
}
```

### 30.2 Auth — Supabase Auth (replaces custom JWT)

> **Note:** There is no custom JWT implementation. Supabase Auth handles all token issuance, refresh, bcrypt hashing, and revocation. The patterns below show how to validate sessions in route handlers and how logout is handled.

```typescript
// lib/supabase/server.ts — session-aware server client (see §12.4)
// In any Route Handler:
const supabase = createClient(); // reads session from httpOnly cookie via @supabase/ssr
const { data: { user }, error } = await supabase.auth.getUser();
if (!user || error) return Response.json({ error: "Unauthorized" }, { status: 401 });
// user.id, user.email, user.user_metadata.role are all available

// Logout — invalidates the Supabase session server-side:
// app/api/v1/auth/logout/route.ts
export async function POST() {
  const supabase = createClient();
  await supabase.auth.signOut(); // revokes token in Supabase Auth, clears cookie
  return Response.json({ ok: true });
}

// Role checks — read from user_metadata or a custom 'user_roles' table via RLS:
async function requireRole(user: User, required: string) {
  const role = user.user_metadata?.role ?? "student";
  if (role !== required) throw new Response("Forbidden", { status: 403 });
}
```

### 30.3 File Upload Security (Supabase Storage)

```typescript
// Supabase Storage bucket policy (set in Supabase dashboard SQL editor):
// CREATE POLICY "Users can upload their own files"
// ON storage.objects FOR INSERT TO authenticated
// WITH CHECK (
//   bucket_id = 'avatars'
//   AND auth.uid()::text = (storage.foldername(name))[1]
//   AND octet_length(metadata->>'size') <= 2097152   -- 2 MB
//   AND lower(storage.extension(name)) IN ('jpg', 'jpeg', 'png', 'webp')
// );

// app/api/v1/upload/route.ts
const ALLOWED_TYPES: Record<string, string[]> = {
  videos:  ["video/mp4", "video/webm"],
  pdfs:    ["application/pdf"],
  avatars: ["image/jpeg", "image/png", "image/webp"],
};

const MAX_SIZES: Record<string, number> = {
  videos:  500_000_000,  // 500 MB
  pdfs:    50_000_000,   // 50 MB
  avatars: 2_000_000,    // 2 MB
};

export async function POST(req: Request) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const bucket = formData.get("bucket") as string;

  // 1. Validate MIME type
  if (!ALLOWED_TYPES[bucket]?.includes(file.type)) {
    return Response.json({ error: `File type ${file.type} not allowed for ${bucket}` }, { status: 400 });
  }

  // 2. Check file size
  if (file.size > (MAX_SIZES[bucket] ?? 10_000_000)) {
    return Response.json({ error: "File too large" }, { status: 413 });
  }

  // 3. Generate safe path (UUID — never use user-provided filename)
  const ext = file.name.split(".").pop()?.toLowerCase();
  const path = `${user.id}/${crypto.randomUUID()}.${ext}`;

  // 4. Upload to Supabase Storage (served via Supabase CDN, not local FS)
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) return Response.json({ error: error.message }, { status: 500 });

  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
  return Response.json({ url: publicUrl, path: data.path }, { status: 201 });
}
```

---

*End of Vanguard CMS PRD v3.0.0 — Complete Master Reference Document*  
*Stack: Next.js · Supabase (PostgreSQL + Auth + Storage + Realtime) · Vercel · Gemini API · TypeScript · Tailwind CSS · GSAP · OGL*  
*Total coverage: 30 sections · 14 pages blueprint · 13 workflow diagrams · 75+ DB tables · 130+ API endpoints · 10 AI integrations · Full deployment + security + testing plan*

