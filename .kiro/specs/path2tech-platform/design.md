# Design Document: Path2Tech Platform

## Overview

Path2Tech is a production-ready, AI-powered student career ecosystem that guides engineering students from their first year through placement-readiness. It combines personalized learning roadmaps, AI mentorship via Google Gemini, gamified progress tracking (XP/quests), a curated resource hub, coding practice, resume tools, internship tracking, and live learning — all in a premium dark-mode SaaS UI built with React + Tailwind CSS.

The platform serves three roles: **students** (primary consumers), **mentors** (content contributors and live class instructors), and **admins** (platform managers with a super-admin portal). It is deployed across Vercel (frontend), Render/Railway (backend), MongoDB Atlas (database), and Cloudinary (file storage), with all AI features powered exclusively by the Google Gemini API with smart caching and RAG augmentation.

The current codebase scaffolds all 24 frontend pages and a basic Express + SQLite prototype backend. This design document specifies the full production architecture — migrating to MongoDB Atlas, implementing real JWT + OAuth authentication, adding the AI caching/RAG layer, and completing every feature to production quality.

---

## Architecture

### System Overview

```mermaid
graph TD
    subgraph Client ["Frontend — Vercel"]
        UI["React 18 + Tailwind CSS\nReact Router v6\nFramer Motion"]
        RC["React Query\nCache Layer"]
        UI --> RC
    end

    subgraph Gateway ["Express API — Render/Railway"]
        AUTH["Auth Middleware\nJWT + OAuth"]
        ROUTES["REST Routes\n/api/v1/*"]
        RAG["RAG Engine\nContext Injector"]
        CACHE["AI Cache\nMongoDB TTL"]
        AUTH --> ROUTES
        ROUTES --> RAG
        RAG --> CACHE
    end

    subgraph Storage ["Data Layer"]
        MONGO["MongoDB Atlas\nPrimary DB"]
        CDN["Cloudinary\nFile Storage"]
    end

    subgraph AI ["AI Layer"]
        GEMINI["Google Gemini API\ngemini-2.5-flash"]
    end

    subgraph OAuth ["Identity Providers"]
        GOOGLE["Google OAuth 2.0"]
        GITHUB["GitHub OAuth"]
        LINKEDIN["LinkedIn OAuth 2.0"]
    end

    UI -->|HTTPS REST| AUTH
    ROUTES --> MONGO
    ROUTES --> CDN
    CACHE -->|miss| GEMINI
    GEMINI -->|response| CACHE
    AUTH -->|token exchange| GOOGLE
    AUTH -->|token exchange| GITHUB
    AUTH -->|token exchange| LINKEDIN
```

### Request Flow

```mermaid
sequenceDiagram
    participant Browser
    participant Vercel as Vercel (React)
    participant API as Express API
    participant Auth as Auth Middleware
    participant DB as MongoDB Atlas
    participant Cloudinary
    participant Cache as AI Cache (MongoDB)
    participant Gemini as Gemini API

    Browser->>Vercel: Load React SPA
    Browser->>API: POST /api/v1/auth/login
    API->>DB: Verify credentials
    DB-->>API: User document
    API-->>Browser: JWT access + refresh tokens

    Browser->>API: GET /api/v1/dashboard (Bearer JWT)
    API->>Auth: Verify JWT
    Auth->>DB: Load user session
    DB-->>Auth: User + role
    API->>DB: Query dashboard data
    DB-->>API: Aggregated stats
    API-->>Browser: Dashboard payload

    Browser->>API: POST /api/v1/ai/mentor (AI request)
    API->>Cache: Lookup question hash
    alt Cache Hit
        Cache-->>API: Cached response
    else Cache Miss
        API->>DB: Fetch RAG context (roadmaps, notes, projects)
        DB-->>API: Context documents
        API->>Gemini: Prompt + RAG context
        Gemini-->>API: AI response
        API->>Cache: Store response (TTL 24h)
    end
    API-->>Browser: AI response

    Browser->>API: POST /api/v1/notes/upload
    API->>Cloudinary: Upload PDF
    Cloudinary-->>API: secure_url
    API->>DB: Save Note doc (url only)
    DB-->>API: Saved Note
    API-->>Browser: Note with cdn_url
```

---

## Components and Interfaces

### Frontend Component Tree

```mermaid
graph TD
    App["App.jsx\nAuthProvider + QueryClientProvider + Router"]
    App --> Layout["Layout.jsx\nSidebar + TopNavbar + Outlet"]
    App --> Onboarding["Onboarding.jsx\nBranch/Year/Goal Setup"]

    Layout --> Dashboard
    Layout --> Roadmap
    Layout --> MyRoadmap["PersonalizedRoadmap"]
    Layout --> Projects
    Layout --> Internships
    Layout --> AIChatbot
    Layout --> NotesHub
    Layout --> AIPlanner
    Layout --> DailyTasks
    Layout --> SmartNotes
    Layout --> ApplicationTracker
    Layout --> PortfolioBuilder
    Layout --> CareerQuest
    Layout --> Analytics
    Layout --> SkillGap
    Layout --> MockInterview
    Layout --> PracticeZone
    Layout --> LiveLearning
    Layout --> ResumeBuilder
    Layout --> ResumeTemplates
    Layout --> Profile
    Layout --> AdminPortal
    Layout --> ResourceHub
```

### Component: AuthContext

**Purpose**: Provides authentication state, user profile, and OAuth redirect helpers across the app.

**Interface**:

```typescript
interface AuthContextValue {
  user: User | null;
  isLoadingAuth: boolean;
  isLoadingPublicSettings: boolean;
  authError: AuthError | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  navigateToLogin: () => void;
  refreshUser: () => Promise<void>;
}

interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  branch: string;
  current_year: "1" | "2" | "3" | "4";
  career_goal: string;
  skills: string[];
  xp: number;
  level: number;
  streak: number;
  role: "student" | "mentor" | "admin";
  onboarded: boolean;
  provider: "email" | "google" | "github" | "linkedin";
}

interface AuthError {
  type: "auth_required" | "user_not_registered" | "token_expired";
  message: string;
}
```

**Responsibilities**:

- Persist JWT tokens in `localStorage` (access) and `httpOnly cookie` (refresh)
- Auto-refresh access token before expiry using refresh token
- Load user profile on mount via `/api/v1/auth/me`
- Expose OAuth redirect URLs for Google/GitHub/LinkedIn

### Component: API Client (`apiClient.js`)

**Purpose**: Centralized HTTP client with auth header injection, error handling, and request/response typing.

**Interface**:

```typescript
interface APIClient {
  auth: {
    me: () => Promise<User>;
    login: (creds: LoginCredentials) => Promise<AuthTokens>;
    register: (data: RegisterData) => Promise<AuthTokens>;
    logout: () => Promise<void>;
    refresh: () => Promise<AuthTokens>;
    forgotPassword: (email: string) => Promise<void>;
    resetPassword: (token: string, password: string) => Promise<void>;
    verifyOTP: (email: string, otp: string) => Promise<void>;
    updateMe: (updates: Partial<User>) => Promise<User>;
    oauthCallback: (
      provider: OAuthProvider,
      code: string,
    ) => Promise<AuthTokens>;
  };
  users: ResourceClient<User>;
  roadmaps: ResourceClient<Roadmap>;
  projects: ResourceClient<Project>;
  notes: ResourceClient<Note>;
  codingProblems: ResourceClient<CodingProblem>;
  internships: ResourceClient<Internship>;
  liveClasses: ResourceClient<LiveClass>;
  resumeTemplates: ResourceClient<ResumeTemplate>;
  announcements: ResourceClient<Announcement>;
  ai: {
    mentor: (message: string, context: AIContext) => Promise<string>;
    analyzeResume: (resumeText: string) => Promise<ResumeAnalysis>;
    mockInterview: (
      question: string,
      answer: string,
    ) => Promise<InterviewFeedback>;
    explainNote: (noteContent: string) => Promise<string>;
    generateQuiz: (topic: string, difficulty: string) => Promise<Quiz>;
    skillGap: (
      currentSkills: string[],
      targetRole: string,
    ) => Promise<SkillGapReport>;
    weeklyPlanner: (context: PlannerContext) => Promise<WeeklyPlan>;
    recommendProjects: (profile: User) => Promise<Project[]>;
    debugCode: (
      code: string,
      error: string,
      language: string,
    ) => Promise<string>;
  };
  admin: {
    stats: () => Promise<AdminStats>;
    settings: () => Promise<AdminSettings>;
    updateSettings: (
      settings: Partial<AdminSettings>,
    ) => Promise<AdminSettings>;
    featureFlags: () => Promise<FeatureFlags>;
    toggleFeature: (feature: string, enabled: boolean) => Promise<void>;
  };
}

interface ResourceClient<T> {
  list: (params?: QueryParams) => Promise<PaginatedResponse<T>>;
  get: (id: string) => Promise<T>;
  create: (data: Partial<T>) => Promise<T>;
  update: (id: string, data: Partial<T>) => Promise<T>;
  delete: (id: string) => Promise<void>;
}
```

### Component: Layout

**Purpose**: Main shell with collapsible sidebar, top navigation bar, and animated page outlet.

**Responsibilities**:

- Render responsive sidebar with route-based active states
- Display user XP, level badge, and streak in top navbar
- Handle mobile hamburger menu
- Apply dark/light theme toggle
- Show global announcement banner if active announcements exist

### Backend: Express Router Structure

```
/api/v1/
├── auth/
│   ├── POST   /register
│   ├── POST   /login
│   ├── POST   /logout
│   ├── POST   /refresh
│   ├── GET    /me
│   ├── POST   /update-me
│   ├── POST   /forgot-password
│   ├── POST   /reset-password
│   ├── POST   /verify-otp
│   ├── GET    /oauth/google
│   ├── GET    /oauth/google/callback
│   ├── GET    /oauth/github
│   ├── GET    /oauth/github/callback
│   ├── GET    /oauth/linkedin
│   └── GET    /oauth/linkedin/callback
├── users/
│   ├── GET    /                    (admin only)
│   ├── GET    /:id
│   ├── PUT    /:id
│   └── DELETE /:id                 (admin only)
├── roadmaps/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /                    (admin/mentor)
│   ├── PUT    /:id                 (admin/mentor)
│   └── DELETE /:id                 (admin)
├── projects/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /                    (admin/mentor)
│   ├── PUT    /:id
│   └── DELETE /:id                 (admin)
├── notes/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /upload              (multipart, Cloudinary)
│   ├── PUT    /:id
│   └── DELETE /:id
├── coding-problems/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /submit
│   ├── POST   /                    (admin)
│   ├── PUT    /:id                 (admin)
│   └── DELETE /:id                 (admin)
├── internships/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /                    (admin/mentor)
│   ├── PUT    /:id
│   └── DELETE /:id                 (admin)
├── live-classes/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /enroll/:id
│   ├── POST   /                    (admin/mentor)
│   ├── PUT    /:id
│   └── DELETE /:id                 (admin)
├── resume-templates/
│   ├── GET    /
│   ├── GET    /:id
│   ├── POST   /                    (admin)
│   └── DELETE /:id                 (admin)
├── announcements/
│   ├── GET    /active
│   ├── POST   /                    (admin)
│   ├── PUT    /:id                 (admin)
│   └── DELETE /:id                 (admin)
├── ai/
│   ├── POST   /mentor
│   ├── POST   /resume-analyze
│   ├── POST   /mock-interview
│   ├── POST   /explain-note
│   ├── POST   /generate-quiz
│   ├── POST   /skill-gap
│   ├── POST   /weekly-planner
│   ├── POST   /recommend-projects
│   └── POST   /debug-code
├── admin/
│   ├── GET    /stats
│   ├── GET    /settings
│   ├── PUT    /settings
│   ├── GET    /feature-flags
│   └── PUT    /feature-flags
└── health/
    └── GET    /
```

---

## Data Models

### User

```typescript
interface User {
  _id: ObjectId;
  email: string; // unique, indexed
  password_hash?: string; // bcrypt, null for OAuth users
  name: string;
  avatar_url?: string; // Cloudinary URL
  branch: string; // 'CSE' | 'IT' | 'ECE' | 'EEE' | 'MECH' | ...
  current_year: "1" | "2" | "3" | "4";
  career_goal: string; // 'Full Stack' | 'ML/AI' | 'DevOps' | 'Data Science' | ...
  skills: string[]; // ['JavaScript', 'React', ...]
  xp: number; // default 0
  level: number; // derived: floor(xp / 1000) + 1
  streak: number; // consecutive active days
  last_active: Date;
  role: "student" | "mentor" | "admin";
  provider: "email" | "google" | "github" | "linkedin";
  provider_id?: string; // OAuth provider user ID
  onboarded: boolean;
  reset_token?: string;
  reset_token_expiry?: Date;
  otp?: string;
  otp_expiry?: Date;
  roadmap_progress: {
    roadmap_id: ObjectId;
    completed_tasks: string[];
    progress_percent: number;
  }[];
  created_at: Date;
  updated_at: Date;
}
```

**Validation Rules**:

- `email` must be valid format, max 255 chars
- `password_hash` required when `provider === 'email'`
- `current_year` must be one of ['1','2','3','4']
- `xp` non-negative integer
- `skills` array max 50 items

### Roadmap

```typescript
interface Roadmap {
  _id: ObjectId;
  domain: string; // 'Full Stack' | 'ML/AI' | 'DevOps' | ...
  year: "1" | "2" | "3" | "4";
  title: string;
  description: string;
  skills: string[];
  tasks: {
    id: string;
    title: string;
    description: string;
    type: "learn" | "build" | "practice" | "apply";
    xp_reward: number;
    resources: string[]; // URLs or note IDs
    order: number;
  }[];
  estimated_weeks: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  created_by: ObjectId; // admin/mentor user ID
  created_at: Date;
  updated_at: Date;
}
```

### Project

```typescript
interface Project {
  _id: ObjectId;
  title: string;
  domain: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  description: string;
  features: string[];
  tech_stack: string[];
  github_url?: string;
  demo_url?: string;
  thumbnail_url?: string; // Cloudinary URL
  xp_reward: number;
  estimated_hours: number;
  tags: string[];
  created_by: ObjectId;
  created_at: Date;
  updated_at: Date;
}
```

### Note

```typescript
interface Note {
  _id: ObjectId;
  title: string;
  category: string; // 'DSA' | 'Web Dev' | 'ML' | 'OS' | ...
  language: string; // 'English' | 'Hindi' | 'Tamil' | ...
  pdf_url: string; // Cloudinary secure_url
  description?: string;
  tags: string[];
  uploaded_by: ObjectId;
  download_count: number;
  is_approved: boolean;
  created_at: Date;
  updated_at: Date;
}
```

### CodingProblem

```typescript
interface CodingProblem {
  _id: ObjectId;
  title: string;
  slug: string; // unique URL-friendly identifier
  description: string; // markdown
  difficulty: "easy" | "medium" | "hard";
  category: string; // 'Arrays' | 'Trees' | 'DP' | ...
  tags: string[];
  constraints: string;
  examples: { input: string; output: string; explanation?: string }[];
  test_cases: { input: string; expected_output: string; is_hidden: boolean }[];
  starter_code: Record<string, string>; // { javascript: '...', python: '...' }
  solution: Record<string, string>; // admin-only
  hints: string[];
  xp_reward: number;
  created_by: ObjectId;
  created_at: Date;
  updated_at: Date;
}
```

### Internship

```typescript
interface Internship {
  _id: ObjectId;
  company: string;
  role: string;
  domain: string;
  location: string;
  type: "remote" | "on-site" | "hybrid";
  duration: string; // '2 months' | '6 months' | ...
  stipend?: string;
  requirements: string[];
  description: string;
  apply_url: string;
  deadline?: Date;
  is_active: boolean;
  tags: string[];
  created_by: ObjectId;
  created_at: Date;
  updated_at: Date;
}
```

### LiveClass

```typescript
interface LiveClass {
  _id: ObjectId;
  title: string;
  instructor: string;
  instructor_id: ObjectId;
  description: string;
  domain: string;
  schedule: Date;
  duration_minutes: number;
  meeting_url: string; // Zoom/Google Meet/YouTube Live URL
  recording_url?: string; // Cloudinary URL (post-class)
  thumbnail_url?: string; // Cloudinary URL
  enrolled_students: ObjectId[];
  max_students?: number;
  tags: string[];
  is_free: boolean;
  created_at: Date;
  updated_at: Date;
}
```

### ResumeTemplate

```typescript
interface ResumeTemplate {
  _id: ObjectId;
  name: string;
  category: string; // 'Fresher' | 'Tech' | 'Creative' | 'Minimal'
  preview_url: string; // Cloudinary URL
  template_data: Record<string, unknown>; // JSON layout definition
  is_premium: boolean;
  download_count: number;
  created_at: Date;
  updated_at: Date;
}
```

### AICache

```typescript
interface AICache {
  _id: ObjectId;
  question_hash: string; // SHA-256 of normalized prompt, indexed unique
  user_question: string;
  ai_response: string;
  feature: string; // 'mentor' | 'resume' | 'quiz' | ...
  created_at: Date; // TTL index: expires after 24 hours
}
```

**Indexes**:

- `question_hash`: unique
- `created_at`: TTL index with `expireAfterSeconds: 86400`

### Announcement

```typescript
interface Announcement {
  _id: ObjectId;
  title: string;
  description: string;
  type: "info" | "warning" | "success";
  is_active: boolean;
  expires_at?: Date;
  created_by: ObjectId;
  created_at: Date;
  updated_at: Date;
}
```

### AdminSettings

```typescript
interface AdminSettings {
  _id: ObjectId;
  platform_name: string;
  logo_url?: string;
  theme: {
    primary_color: string;
    accent_color: string;
    dark_mode_default: boolean;
  };
  feature_flags: Record<string, boolean>; // feature name -> enabled
  ai_settings: {
    model: string; // 'gemini-2.5-flash'
    max_tokens: number;
    temperature: number;
    cache_ttl_hours: number;
  };
  homepage_content: {
    hero_title: string;
    hero_subtitle: string;
    stats: { label: string; value: string }[];
  };
  updated_at: Date;
}
```

### Entity Collections (User-owned data)

```typescript
// DailyTask
interface DailyTask {
  _id: ObjectId;
  user_id: ObjectId; // indexed
  title: string;
  description?: string;
  type: "ai_generated" | "manual";
  status: "todo" | "in_progress" | "done";
  xp_reward: number;
  due_date: Date;
  created_at: Date;
}

// InternshipApplication
interface InternshipApplication {
  _id: ObjectId;
  user_id: ObjectId; // indexed
  internship_id?: ObjectId;
  company: string;
  role: string;
  status: "saved" | "applied" | "interviewing" | "offered" | "rejected";
  applied_date?: Date;
  notes?: string;
  next_step?: string;
  created_at: Date;
  updated_at: Date;
}

// PortfolioProject
interface PortfolioProject {
  _id: ObjectId;
  user_id: ObjectId; // indexed
  title: string;
  description: string;
  ai_description?: string; // Gemini-generated
  tech_stack: string[];
  github_url?: string;
  demo_url?: string;
  thumbnail_url?: string; // Cloudinary URL
  is_featured: boolean;
  created_at: Date;
}

// SkillProgress
interface SkillProgress {
  _id: ObjectId;
  user_id: ObjectId; // indexed
  skill: string;
  proficiency: number; // 0-100
  last_practiced: Date;
  xp_in_skill: number;
  updated_at: Date;
}

// UserXP (ledger)
interface UserXPEntry {
  _id: ObjectId;
  user_id: ObjectId; // indexed
  action: string; // 'task_complete' | 'problem_solved' | 'quest_done'
  xp: number;
  description: string;
  created_at: Date;
}
```

---

## Algorithmic Pseudocode

### Authentication Flow: Email + Password Login

```pascal
ALGORITHM authenticateEmailPassword(email, password)
INPUT:
  email: String (non-empty, valid email format)
  password: String (non-empty, min 8 chars)
OUTPUT:
  AuthResult containing access_token, refresh_token, user

PRECONDITIONS:
  - email is valid RFC 5322 email format
  - password length >= 8
  - rate limit not exceeded (max 5 attempts per 15 min per IP)

POSTCONDITIONS:
  - On success: access_token valid JWT (15 min), refresh_token valid JWT (7 days)
  - On failure: appropriate error code returned, attempt count incremented
  - No password hash exposed in response

BEGIN
  // 1. Input validation
  IF NOT isValidEmail(email) THEN
    RETURN Error(400, "Invalid email format")
  END IF

  // 2. Rate limit check
  attempts ← rateLimiter.get(ip_address)
  IF attempts >= 5 THEN
    RETURN Error(429, "Too many attempts. Try again later.")
  END IF

  // 3. Fetch user
  user ← db.users.findOne({ email: email.toLowerCase() })
  IF user IS NULL THEN
    rateLimiter.increment(ip_address)
    RETURN Error(401, "Invalid credentials")  // generic to prevent enumeration
  END IF

  // 4. Verify password
  isValid ← bcrypt.compare(password, user.password_hash)
  IF NOT isValid THEN
    rateLimiter.increment(ip_address)
    RETURN Error(401, "Invalid credentials")
  END IF

  // 5. Generate tokens
  accessToken ← jwt.sign({ sub: user._id, role: user.role }, JWT_SECRET, { expiresIn: '15m' })
  refreshToken ← jwt.sign({ sub: user._id, type: 'refresh' }, JWT_REFRESH_SECRET, { expiresIn: '7d' })

  // 6. Update last_active
  db.users.updateOne({ _id: user._id }, { last_active: now(), streak: computeStreak(user) })

  // 7. Reset rate limit on success
  rateLimiter.reset(ip_address)

  RETURN Success({ accessToken, refreshToken, user: sanitizeUser(user) })
END
```

**Loop Invariants**: N/A (no loops)

---

### AI Request Processing: Cache + RAG + Gemini

```pascal
ALGORITHM processAIRequest(userId, feature, prompt, contextParams)
INPUT:
  userId: ObjectId
  feature: String (one of: 'mentor' | 'resume' | 'interview' | 'quiz' | 'skill-gap' | ...)
  prompt: String (non-empty, max 4000 chars)
  contextParams: Object (optional context filters for RAG)
OUTPUT:
  AIResponse: String

PRECONDITIONS:
  - userId is authenticated and active
  - GEMINI_API_KEY is set in environment
  - prompt is non-empty and within length limits
  - feature is a recognized AI feature name

POSTCONDITIONS:
  - Returns non-empty string response
  - Cache is populated if previously missed
  - Cache entry expires after cache_ttl_hours from AdminSettings

BEGIN
  // 1. Normalize and hash prompt for cache lookup
  normalizedPrompt ← prompt.trim().toLowerCase()
  questionHash ← sha256(feature + ':' + userId + ':' + normalizedPrompt)

  // 2. Check AI cache
  cached ← db.ai_cache.findOne({ question_hash: questionHash })
  IF cached IS NOT NULL THEN
    RETURN cached.ai_response
  END IF

  // 3. Build RAG context
  ragContext ← buildRAGContext(userId, feature, contextParams)

  // 4. Construct augmented prompt
  user ← db.users.findById(userId, 'branch current_year career_goal skills')
  systemContext ← formatSystemContext(user)
  augmentedPrompt ← CONCATENATE(
    systemContext,
    "\n\nRelevant Knowledge Base:\n", ragContext,
    "\n\nUser Question:\n", prompt
  )

  // 5. Call Gemini API
  geminiResponse ← callGeminiAPI(augmentedPrompt, feature)
  IF geminiResponse IS NULL THEN
    RETURN Error(502, "AI service temporarily unavailable")
  END IF

  // 6. Store in cache
  db.ai_cache.insertOne({
    question_hash: questionHash,
    user_question: prompt,
    ai_response: geminiResponse,
    feature: feature,
    created_at: now()
  })

  RETURN geminiResponse
END

ALGORITHM buildRAGContext(userId, feature, params)
INPUT:
  userId: ObjectId
  feature: String
  params: Object
OUTPUT:
  contextString: String (formatted context for prompt injection)

PRECONDITIONS:
  - userId is valid
  - feature is a recognized feature name

POSTCONDITIONS:
  - Returns context string with at most MAX_RAG_TOKENS tokens
  - Context is relevant to the specified feature

BEGIN
  context ← []
  user ← db.users.findById(userId, 'branch current_year career_goal skills')

  // Feature-specific context queries
  MATCH feature WITH
    CASE 'mentor':
      roadmaps ← db.roadmaps.find(
        { domain: user.career_goal, year: user.current_year },
        { limit: 3, projection: 'title tasks.title tasks.description' }
      )
      context.add(formatRoadmaps(roadmaps))

    CASE 'skill-gap':
      allRoadmaps ← db.roadmaps.find(
        { domain: user.career_goal },
        { limit: 5 }
      )
      context.add(formatRoadmaps(allRoadmaps))

    CASE 'recommend-projects':
      projects ← db.projects.find(
        { domain: user.career_goal },
        { limit: 10, sort: { difficulty: 1 } }
      )
      context.add(formatProjects(projects))

    CASE 'quiz':
      notes ← db.notes.find(
        { category: params.topic },
        { limit: 3, projection: 'title description' }
      )
      context.add(formatNotes(notes))

    DEFAULT:
      // General context: user roadmap progress
      PASS
  END MATCH

  // Trim to MAX_RAG_TOKENS
  contextString ← joinAndTruncate(context, MAX_RAG_TOKENS)
  RETURN contextString
END
```

**Loop Invariants**: N/A (no iterative loops with state)

---

### XP & Level Computation

```pascal
ALGORITHM awardXP(userId, action, xpAmount)
INPUT:
  userId: ObjectId
  action: String
  xpAmount: Integer (positive)
OUTPUT:
  UpdatedUser with new xp, level, levelUp flag

PRECONDITIONS:
  - userId is valid and exists
  - xpAmount > 0
  - action is a recognized action type

POSTCONDITIONS:
  - user.xp increased by xpAmount
  - user.level = floor(user.xp / 1000) + 1
  - XP ledger entry created
  - If level increased, levelUp = true in response

BEGIN
  user ← db.users.findById(userId)
  previousLevel ← user.level

  newXP ← user.xp + xpAmount
  newLevel ← FLOOR(newXP / 1000) + 1

  // Atomic update
  db.users.updateOne(
    { _id: userId },
    { $set: { xp: newXP, level: newLevel, updated_at: now() } }
  )

  // Ledger entry
  db.user_xp.insertOne({
    user_id: userId,
    action: action,
    xp: xpAmount,
    description: ACTION_DESCRIPTIONS[action],
    created_at: now()
  })

  levelUp ← (newLevel > previousLevel)

  RETURN { xp: newXP, level: newLevel, levelUp: levelUp }
END

ALGORITHM computeStreak(user)
INPUT:
  user: User document
OUTPUT:
  newStreak: Integer

PRECONDITIONS:
  - user.last_active is a valid Date or null

POSTCONDITIONS:
  - Returns incremented streak if last_active was yesterday
  - Returns 1 if last_active was before yesterday (streak broken)
  - Returns current streak if already active today

BEGIN
  now ← today() // date only, no time

  IF user.last_active IS NULL THEN
    RETURN 1
  END IF

  lastActive ← dateOnly(user.last_active)
  diffDays ← daysDifference(now, lastActive)

  IF diffDays = 0 THEN
    RETURN user.streak  // already counted today
  ELSE IF diffDays = 1 THEN
    RETURN user.streak + 1  // consecutive day
  ELSE
    RETURN 1  // streak broken
  END IF
END
```

---

### Roadmap Progress Tracking

```pascal
ALGORITHM updateRoadmapProgress(userId, roadmapId, completedTaskId)
INPUT:
  userId: ObjectId
  roadmapId: ObjectId
  completedTaskId: String
OUTPUT:
  ProgressResult with updated progress_percent, xp_awarded

PRECONDITIONS:
  - userId is valid
  - roadmapId references an existing Roadmap document
  - completedTaskId is a valid task id within the roadmap

POSTCONDITIONS:
  - completedTaskId added to user's completed_tasks for this roadmap (idempotent)
  - progress_percent = (completed_tasks.length / total_tasks.length) * 100
  - XP awarded for task if not previously completed

BEGIN
  roadmap ← db.roadmaps.findById(roadmapId)
  IF roadmap IS NULL THEN
    RETURN Error(404, "Roadmap not found")
  END IF

  task ← roadmap.tasks.find(t => t.id = completedTaskId)
  IF task IS NULL THEN
    RETURN Error(404, "Task not found in roadmap")
  END IF

  // Find or create user roadmap progress entry
  userProgress ← user.roadmap_progress.find(p => p.roadmap_id = roadmapId)

  alreadyCompleted ← userProgress?.completed_tasks.includes(completedTaskId)

  IF NOT alreadyCompleted THEN
    // Add to completed list
    db.users.updateOne(
      { _id: userId, "roadmap_progress.roadmap_id": roadmapId },
      { $addToSet: { "roadmap_progress.$.completed_tasks": completedTaskId } }
    )
    // Award XP
    xpResult ← awardXP(userId, 'task_complete', task.xp_reward)
  END IF

  // Recalculate progress
  updatedUser ← db.users.findById(userId)
  progress ← updatedUser.roadmap_progress.find(p => p.roadmap_id = roadmapId)
  progressPercent ← (progress.completed_tasks.length / roadmap.tasks.length) * 100

  // Update cached progress_percent
  db.users.updateOne(
    { _id: userId, "roadmap_progress.roadmap_id": roadmapId },
    { $set: { "roadmap_progress.$.progress_percent": progressPercent } }
  )

  RETURN { progress_percent: progressPercent, xp_awarded: alreadyCompleted ? 0 : task.xp_reward }
END
```

---

## Key Functions with Formal Specifications

### `POST /api/v1/auth/register`

```typescript
function registerUser(req: Request, res: Response): Promise<void>;
// body: { email, password, name, branch?, current_year?, career_goal? }
```

**Preconditions:**

- `email` is unique in the `users` collection
- `password` length >= 8
- `name` is non-empty string

**Postconditions:**

- New `User` document created with `role: 'student'`, `xp: 0`, `onboarded: false`
- `password_hash` is bcrypt hash (cost factor 12) — raw password never stored
- Returns `{ accessToken, refreshToken, user }` with 201 status
- OTP verification email sent asynchronously

---

### `POST /api/v1/ai/mentor`

```typescript
function aiMentor(req: AuthenticatedRequest, res: Response): Promise<void>;
// body: { message: string, conversation_history?: Message[] }
```

**Preconditions:**

- User is authenticated (valid JWT)
- `message` is non-empty, max 4000 chars
- `conversation_history` max 20 messages

**Postconditions:**

- Returns AI response string (markdown formatted)
- Cache populated for future identical questions from same user
- No side effects on user document

---

### `POST /api/v1/notes/upload`

```typescript
function uploadNote(req: AuthenticatedRequest, res: Response): Promise<void>;
// body: multipart/form-data: { file: PDF, title, category, language, tags? }
```

**Preconditions:**

- File is PDF (MIME: `application/pdf`), max 20MB
- `title` is non-empty, max 200 chars
- User is authenticated

**Postconditions:**

- File uploaded to Cloudinary folder `path2tech/notes/`
- `Note` document created with `pdf_url` = Cloudinary `secure_url` (only URL stored in MongoDB)
- Returns created `Note` document

---

### `GET /api/v1/roadmaps` (with pagination)

```typescript
function listRoadmaps(req: AuthenticatedRequest, res: Response): Promise<void>;
// query: { domain?, year?, page?, limit?, sort? }
```

**Preconditions:**

- `page` >= 1 (default 1)
- `limit` between 1 and 100 (default 20)

**Postconditions:**

- Returns `{ data: Roadmap[], total, page, limit, totalPages }`
- MongoDB query uses projection to exclude sensitive fields
- Results filtered by `domain` and `year` if provided

---

### `POST /api/v1/coding-problems/submit`

```typescript
function submitSolution(
  req: AuthenticatedRequest,
  res: Response,
): Promise<void>;
// body: { problem_id: string, language: string, code: string }
```

**Preconditions:**

- `problem_id` references an existing `CodingProblem`
- `language` is one of supported languages
- `code` is non-empty, max 50KB

**Postconditions:**

- Code executed against all non-hidden test cases
- Returns `{ passed: number, total: number, results: TestResult[], xp_awarded: number }`
- XP awarded via `awardXP()` only on first fully-passing submission

---

## Example Usage

### Frontend: Making an AI Mentor Request

```typescript
// src/pages/AIChatbot.jsx
import { api } from "@/api/apiClient";
import { useMutation } from "@tanstack/react-query";

const useMentorChat = () => {
  return useMutation({
    mutationFn: async ({ message, history }) => {
      return api.ai.mentor(message, { conversation_history: history });
    },
    onError: (error) => {
      toast.error("AI Mentor is temporarily unavailable.");
    },
  });
};

// Usage in component
const { mutate: sendMessage, isPending } = useMentorChat();
sendMessage({ message: userInput, history: conversationHistory });
```

### Frontend: Uploading a Note with Cloudinary

```typescript
// src/pages/NotesHub.jsx
const uploadNote = async (file, metadata) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("title", metadata.title);
  formData.append("category", metadata.category);
  formData.append("language", metadata.language);

  const response = await fetch(`${API_BASE}/api/v1/notes/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
    body: formData, // no Content-Type header — browser sets multipart boundary
  });
  return response.json(); // returns Note document with pdf_url
};
```

### Backend: JWT Middleware

```javascript
// server/middleware/auth.js
const verifyJWT = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select("-password_hash");
    if (!user) return res.status(401).json({ error: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: "Token expired", code: "TOKEN_EXPIRED" });
    }
    return res.status(401).json({ error: "Invalid token" });
  }
};
```

### Backend: Mongoose User Schema

```javascript
// server/models/User.js (production MongoDB version)
const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password_hash: { type: String },
    name: { type: String, required: true },
    avatar_url: String,
    branch: String,
    current_year: { type: String, enum: ["1", "2", "3", "4"] },
    career_goal: String,
    skills: [String],
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },
    last_active: Date,
    role: {
      type: String,
      enum: ["student", "mentor", "admin"],
      default: "student",
    },
    provider: {
      type: String,
      enum: ["email", "google", "github", "linkedin"],
      default: "email",
    },
    provider_id: String,
    onboarded: { type: Boolean, default: false },
    roadmap_progress: [
      {
        roadmap_id: { type: mongoose.Schema.Types.ObjectId, ref: "Roadmap" },
        completed_tasks: [String],
        progress_percent: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

// TTL index on AICache
const aiCacheSchema = new mongoose.Schema({
  question_hash: { type: String, required: true, unique: true },
  user_question: String,
  ai_response: String,
  feature: String,
  created_at: { type: Date, default: Date.now },
});
aiCacheSchema.index({ created_at: 1 }, { expireAfterSeconds: 86400 });
```

---

## Correctness Properties

_A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees._

### Property 1: XP Monotonicity

_For any_ valid authenticated `userId` and positive integer `n`, invoking `awardXP(userId, action, n)` always produces `user.xp_new >= user.xp_old`; XP never decreases as a result of an award operation.

**Validates: Requirements 8.1**

---

### Property 2: Level Consistency

_For any_ user at any point in time, `user.level === Math.floor(user.xp / 1000) + 1`; the level value is always a deterministic function of the current XP total.

**Validates: Requirements 8.2**

---

### Property 3: Cache Idempotency

_For any_ pair of calls to `processAIRequest(userId, feature, prompt)` with identical inputs within the 24-hour TTL window, the second call always returns the same response string as the first (cache hit path), regardless of intervening time.

**Validates: Requirements 9.3, 9.6**

---

### Property 4: Roadmap Progress Bounds

_For any_ user and roadmap, `progress_percent` is always in the closed interval `[0, 100]` and equals exactly `(completed_tasks.length / total_tasks.length) * 100` after every task completion or update.

**Validates: Requirements 7.4, 7.8**

---

### Property 5: Password Security

_For any_ user where `provider === 'email'`, the raw password string is never persisted; only the output of `bcrypt.hash(password, 12)` is stored in the `password_hash` field, and `bcrypt.compare(raw, hash)` is the sole mechanism for verification.

**Validates: Requirements 1.2**

---

### Property 6: Token TTL Enforcement

_For any_ access token or refresh token, presenting it after its respective expiry time (15 minutes for access, 7 days for refresh) is always rejected with HTTP 401 and error code `TOKEN_EXPIRED`.

**Validates: Requirements 4.1, 4.5**

---

### Property 7: File URL Integrity

_For any_ document in the `Notes`, `ResumeTemplates`, and `LiveClasses` collections, every `*_url` field contains a valid Cloudinary HTTPS URL matching the pattern `https://res.cloudinary.com/...`; no binary file data is stored directly in MongoDB.

**Validates: Requirements 10.2, 10.3**

---

### Property 8: Role Enforcement

_For any_ request to an admin-only route, if `req.user.role !== 'admin'` then the response is always HTTP 403 with error code `FORBIDDEN`; no admin data is returned regardless of other valid credentials.

**Validates: Requirements 5.1, 14.5**

---

### Property 9: Streak Non-Regression

_For any_ user document, `computeStreak(user)` never returns a value greater than `user.streak + 1` for any single invocation; the streak counter can never increase by more than 1 per calendar day per user.

**Validates: Requirements 8.5, 8.6**

---

### Property 10: Task Completion Idempotency

_For any_ user and roadmap task, marking the same task as complete two or more times results in exactly the same `progress_percent` and total XP awarded as marking it complete once; the operation is fully idempotent.

**Validates: Requirements 7.5, 7.6**

---

### Property 11: Pagination Formula

_For any_ list endpoint call with `total >= 0` and `limit >= 1`, the returned `totalPages` always equals `Math.ceil(total / limit)`.

**Validates: Requirements 7.2**

---

### Property 12: Registration Password Hash Round-Trip

_For any_ registration with raw password `p`, the stored `password_hash` always satisfies `bcrypt.compare(p, password_hash) === true` and `password_hash !== p`.

**Validates: Requirements 1.2**

---

### Property 13: RAG Context Relevance

_For any_ AI request with `feature === 'mentor'`, the injected RAG context string only contains data from roadmaps where `domain` matches the user's `career_goal` and `year` matches the user's `current_year`.

**Validates: Requirements 9.4, 9.9**

---

## Error Handling

### Authentication Errors

| Scenario               | HTTP Status | Error Code            | Response                         |
| ---------------------- | ----------- | --------------------- | -------------------------------- |
| Invalid credentials    | 401         | `INVALID_CREDENTIALS` | Generic message (no enumeration) |
| Token expired          | 401         | `TOKEN_EXPIRED`       | Client should refresh token      |
| Token invalid/tampered | 401         | `INVALID_TOKEN`       | Re-login required                |
| Rate limit exceeded    | 429         | `RATE_LIMITED`        | `Retry-After` header set         |
| Unauthorized role      | 403         | `FORBIDDEN`           | Role insufficient                |

### AI Errors

| Scenario               | HTTP Status | Error Code        | Recovery                          |
| ---------------------- | ----------- | ----------------- | --------------------------------- |
| Gemini API unavailable | 502         | `AI_UNAVAILABLE`  | Show cached or fallback message   |
| Prompt too long        | 400         | `PROMPT_TOO_LONG` | Truncate and retry                |
| Rate limit (Gemini)    | 429         | `AI_RATE_LIMITED` | Exponential backoff + cache check |
| Invalid API key        | 500         | `AI_CONFIG_ERROR` | Admin notification                |

### File Upload Errors

| Scenario               | HTTP Status | Error Code          | Recovery                       |
| ---------------------- | ----------- | ------------------- | ------------------------------ |
| File too large (>20MB) | 413         | `FILE_TOO_LARGE`    | Inform user of limit           |
| Invalid MIME type      | 415         | `INVALID_FILE_TYPE` | Accepted types: PDF, PNG, JPG  |
| Cloudinary failure     | 502         | `UPLOAD_FAILED`     | Retry with exponential backoff |

---

## Testing Strategy

### Unit Testing Approach

Test all business logic functions in isolation:

- `computeStreak(user)` — all 3 branches (same day, consecutive, broken)
- `awardXP(userId, action, amount)` — normal award, level-up boundary, idempotency
- `buildRAGContext(userId, feature, params)` — all feature cases, token truncation
- `processAIRequest(...)` — cache hit path, cache miss path, Gemini error path
- JWT middleware — valid token, expired token, missing token, malformed token
- Password hashing — never stores plain text, bcrypt comparison

### Property-Based Testing Approach

**Property Test Library**: fast-check

Key properties to test:

- `level === Math.floor(xp / 1000) + 1` holds for all XP values `[0, Number.MAX_SAFE_INTEGER]`
- `computeStreak` never returns a value > `user.streak + 1`
- `buildRAGContext` result always fits within `MAX_RAG_TOKENS`
- Cache hash determinism: same inputs always produce same SHA-256 hash
- Pagination: `totalPages === Math.ceil(total / limit)` for all `total >= 0, limit >= 1`

### Integration Testing Approach

- Auth flow: register → verify OTP → login → get /me → refresh → logout
- AI flow: first request (cache miss) → identical second request (cache hit)
- File upload: POST multipart → Cloudinary URL stored → GET note returns URL
- XP flow: complete task → XP awarded → level recalculated → ledger entry created
- RBAC: student cannot access admin routes, mentor can access mentor routes

---

## Performance Considerations

- **Pagination**: All list endpoints default `limit: 20`, max `limit: 100`. MongoDB skip/limit with indexed sort fields.
- **AI Cache**: SHA-256 indexed cache with 24-hour TTL eliminates redundant Gemini API calls for identical prompts.
- **React Query**: Frontend caches API responses with configurable `staleTime` (default 5 min for static data, 0 for real-time data).
- **Lazy Loading**: React `lazy()` + `Suspense` for all 24 page components — only loaded on route visit.
- **Cloudinary Optimization**: Images served via Cloudinary CDN with automatic format/quality optimization (`f_auto,q_auto`).
- **MongoDB Indexes**: All `user_id` fields on entity collections indexed. `email` on Users unique indexed. `question_hash` on AICache unique indexed.
- **Connection Pooling**: Mongoose connection pool (default 5, configurable via `MONGO_POOL_SIZE` env var).
- **Framer Motion**: `AnimatePresence` used for page transitions; `will-change: transform` applied only during animation to avoid GPU layer thrashing.

---

## Security Considerations

- **JWT**: Short-lived access tokens (15 min) + rotating refresh tokens (7 days, stored `httpOnly`). Refresh tokens invalidated on logout.
- **Password Hashing**: bcrypt with cost factor 12. Minimum 8-char password enforced.
- **Rate Limiting**: express-rate-limit on auth endpoints (5 req/15min per IP), AI endpoints (30 req/min per user).
- **CORS**: Whitelist Vercel deployment domain only. `credentials: true` with specific origin.
- **Helmet.js**: HTTP security headers (CSP, HSTS, X-Frame-Options, etc.).
- **Input Validation**: All request bodies validated with Zod schemas before processing.
- **SQL Injection**: N/A (MongoDB). Mongoose enforces schema types; user inputs never interpolated into raw MongoDB queries.
- **XSS**: React escapes output by default. `react-markdown` uses `rehype-sanitize` plugin for user-generated markdown content.
- **File Upload Security**: MIME type validation on upload. Max file size 20MB. Cloudinary stores files; no server filesystem writes.
- **OAuth State Parameter**: CSRF protection for OAuth callbacks via `state` parameter verification.
- **Admin Routes**: Role middleware checks `req.user.role === 'admin'` on all `/api/v1/admin/*` routes.
- **Secrets**: All API keys and JWT secrets via environment variables. Never committed to version control.

---

## Dependencies

### Frontend

| Package               | Version  | Purpose                                    |
| --------------------- | -------- | ------------------------------------------ |
| react                 | ^18.2.0  | UI framework                               |
| react-router-dom      | ^6.26.0  | Client-side routing                        |
| @tanstack/react-query | ^5.84.1  | Server state management & caching          |
| framer-motion         | ^11.18.2 | Animations and transitions                 |
| tailwindcss           | ^3.4.17  | Utility-first CSS                          |
| recharts              | 2.15.3   | Analytics charts                           |
| react-markdown        | ^9.0.1   | Render AI markdown responses               |
| @hello-pangea/dnd     | ^17.0.0  | Kanban drag-and-drop (Application Tracker) |
| lucide-react          | ^0.475.0 | Icon library                               |
| zod                   | ^3.24.2  | Frontend form validation                   |
| jspdf                 | ^4.0.0   | Resume PDF export                          |

### Backend (to be added)

| Package                  | Version  | Purpose                         |
| ------------------------ | -------- | ------------------------------- |
| mongoose                 | ^8.x     | MongoDB ODM                     |
| jsonwebtoken             | ^9.x     | JWT generation and verification |
| bcryptjs                 | ^2.x     | Password hashing                |
| passport                 | ^0.7.x   | OAuth strategy framework        |
| passport-google-oauth20  | ^2.x     | Google OAuth                    |
| passport-github2         | ^0.1.x   | GitHub OAuth                    |
| passport-linkedin-oauth2 | ^2.x     | LinkedIn OAuth                  |
| multer                   | ^1.x     | Multipart file upload           |
| cloudinary               | ^2.x     | Cloudinary SDK for file upload  |
| express-rate-limit       | ^7.x     | Rate limiting                   |
| helmet                   | ^8.x     | HTTP security headers           |
| nodemailer               | ^6.x     | OTP email delivery              |
| crypto                   | built-in | SHA-256 for cache key hashing   |

### External Services

| Service           | Purpose                               |
| ----------------- | ------------------------------------- |
| MongoDB Atlas     | Primary database (free tier M0 → M10) |
| Cloudinary        | PDF, image, video file storage        |
| Google Gemini API | All AI features (gemini-2.5-flash)    |
| Google OAuth      | Social login                          |
| GitHub OAuth      | Social login                          |
| LinkedIn OAuth    | Social login                          |
| Vercel            | Frontend deployment                   |
| Render / Railway  | Backend deployment                    |
