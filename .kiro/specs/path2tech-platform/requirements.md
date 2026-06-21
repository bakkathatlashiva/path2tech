# Requirements Document

## Introduction

Path2Tech is a production-ready, AI-powered student career ecosystem that guides engineering students from their first year through placement-readiness. The platform serves three roles — **students**, **mentors**, and **admins** — and combines personalized learning roadmaps, AI mentorship via Google Gemini, gamified progress tracking (XP/levels/streaks), a curated resource hub, coding practice, resume tools, internship tracking, and live learning sessions in a premium dark-mode SaaS UI.

This document derives formal requirements from the approved design document, covering authentication, user management, learning roadmaps, AI features, gamification, content management, file handling, coding practice, live learning, portfolio/application tracking, and platform administration.

---

## Glossary

- **System**: The Path2Tech platform (frontend React SPA + Express REST API)
- **Auth_Service**: The authentication subsystem responsible for JWT issuance, OAuth, and OTP flows
- **AI_Service**: The AI subsystem that interfaces with Google Gemini via RAG and caching
- **Cache**: The MongoDB-backed AI response cache with a 24-hour TTL
- **RAG_Engine**: The Retrieval-Augmented Generation engine that injects contextual data into AI prompts
- **XP_Engine**: The subsystem responsible for awarding experience points and computing user levels and streaks
- **RBAC**: Role-Based Access Control enforced by the auth middleware
- **Roadmap**: A structured learning path composed of ordered tasks, associated with a career domain and academic year
- **Note**: A user-uploaded or admin-approved PDF study resource stored via Cloudinary
- **CodingProblem**: A programming challenge with test cases, starter code, and an XP reward
- **LiveClass**: A scheduled online learning session with instructor, meeting URL, and enrollment tracking
- **PortfolioProject**: A student's personal project entry, optionally enhanced with AI-generated descriptions
- **InternshipApplication**: A student's tracked record of an internship opportunity at any stage of the application pipeline
- **AdminSettings**: Platform-wide configuration including theme, AI parameters, and feature flags
- **JWT**: JSON Web Token used for stateless authentication
- **OAuth**: Open Authorization protocol used for social login via Google, GitHub, and LinkedIn
- **OTP**: One-Time Password sent via email for account verification and password reset
- **Cloudinary**: The external CDN service used for storing all binary files (PDFs, images, videos)
- **bcrypt**: The password hashing algorithm used to store credentials securely
- **Streak**: The count of consecutive calendar days a user has been active on the platform

---

## Requirements

### Requirement 1: User Registration

**User Story:** As a new student, I want to create an account with my email and password, so that I can access the platform and begin my learning journey.

#### Acceptance Criteria

1. WHEN a user submits a registration request with a valid email, a password of at least 8 characters, and a non-empty name, THEN the System SHALL create a new User document with `role: 'student'`, `xp: 0`, `level: 1`, `onboarded: false`, and `provider: 'email'`
2. WHEN a registration request is received, THE Auth_Service SHALL store only the bcrypt hash (cost factor 12) of the password and SHALL NOT persist the raw password string
3. WHEN a user is successfully registered, THE System SHALL return an access token (15-minute expiry), a refresh token (7-day expiry), and the sanitized User object with HTTP status 201
4. WHEN a registration request contains an email already present in the users collection, THEN THE System SHALL return HTTP 409 with error code `EMAIL_IN_USE`
5. WHEN a registration request contains a password shorter than 8 characters, THEN THE System SHALL return HTTP 400 with a descriptive validation error
6. WHEN a user is successfully registered, THE System SHALL send an OTP verification email asynchronously without blocking the registration response

---

### Requirement 2: User Authentication — Email and Password Login

**User Story:** As a registered student, I want to log in with my email and password, so that I can access my personalized dashboard and learning content.

#### Acceptance Criteria

1. WHEN a login request is received with a valid email and matching password, THE Auth_Service SHALL return a signed JWT access token (15-minute expiry) and a signed JWT refresh token (7-day expiry) along with the sanitized User object
2. WHEN a login request is received with an unrecognized email or incorrect password, THE Auth_Service SHALL return HTTP 401 with error code `INVALID_CREDENTIALS` and SHALL NOT reveal which field was incorrect
3. WHEN a login attempt originates from an IP address that has exceeded 5 failed attempts within 15 minutes, THE Auth_Service SHALL return HTTP 429 with error code `RATE_LIMITED` and a `Retry-After` header
4. WHEN a login request is received with a valid email and matching password, THE System SHALL update the user's `last_active` timestamp and recalculate the `streak` field using the streak computation algorithm
5. WHEN a valid login occurs after 5 prior failed attempts from the same IP, THE Auth_Service SHALL reset the failed-attempt counter for that IP

---

### Requirement 3: OAuth Social Login

**User Story:** As a student, I want to log in using my Google, GitHub, or LinkedIn account, so that I can access the platform without managing a separate password.

#### Acceptance Criteria

1. WHEN a user initiates an OAuth login flow with Google, GitHub, or LinkedIn, THE Auth_Service SHALL redirect the user to the selected provider's authorization endpoint with a CSRF-protection `state` parameter
2. WHEN the OAuth provider returns a valid callback with a matching `state` parameter, THE Auth_Service SHALL exchange the authorization code for provider tokens, retrieve the user's profile, and upsert a User document with the appropriate `provider` and `provider_id`
3. WHEN an OAuth callback is received with a mismatched or missing `state` parameter, THEN THE Auth_Service SHALL return HTTP 400 with error code `OAUTH_STATE_MISMATCH`
4. WHEN a user authenticates via OAuth for the first time, THE System SHALL create a new User document with `onboarded: false` and return access and refresh tokens
5. WHEN an OAuth user already exists in the database by email, THE System SHALL link the OAuth identity to the existing account rather than creating a duplicate

---

### Requirement 4: JWT Token Lifecycle

**User Story:** As an authenticated user, I want my session to remain active seamlessly, so that I am not interrupted by unnecessary re-authentication during normal use.

#### Acceptance Criteria

1. WHEN an access token is presented after its 15-minute expiry window, THE Auth_Service SHALL return HTTP 401 with error code `TOKEN_EXPIRED`
2. WHEN a valid, unexpired refresh token is presented to the `/api/v1/auth/refresh` endpoint, THE Auth_Service SHALL issue a new access token and a new refresh token, and SHALL invalidate the old refresh token
3. WHEN an access token has been tampered with or is structurally invalid, THE Auth_Service SHALL return HTTP 401 with error code `INVALID_TOKEN`
4. WHEN a user logs out, THE Auth_Service SHALL invalidate the user's refresh token so it cannot be used to obtain new access tokens
5. THE Auth_Service SHALL store the access token with a 15-minute expiry and the refresh token with a 7-day expiry; these durations SHALL NOT be configurable at runtime without redeployment

---

### Requirement 5: Role-Based Access Control

**User Story:** As a platform admin, I want API routes to enforce role boundaries, so that students cannot access or modify admin-only resources.

#### Acceptance Criteria

1. WHEN a request targets any route under `/api/v1/admin/*` and `req.user.role` is not `'admin'`, THE RBAC middleware SHALL return HTTP 403 with error code `FORBIDDEN` and SHALL NOT return any admin data
2. WHEN a request targets a mentor-or-admin-restricted route (roadmap creation, project creation, live class creation) and `req.user.role` is `'student'`, THE RBAC middleware SHALL return HTTP 403 with error code `FORBIDDEN`
3. WHEN a request to any protected route is made without a valid JWT in the `Authorization: Bearer` header, THE Auth_Service SHALL return HTTP 401 with error code `AUTH_REQUIRED`
4. WHEN an authenticated user with role `'admin'` or `'mentor'` creates a resource, THE System SHALL record the creator's `_id` in the `created_by` field of that resource document

---

### Requirement 6: User Profile and Onboarding

**User Story:** As a new student, I want to complete an onboarding flow where I set my branch, academic year, and career goal, so that the platform can personalize my learning roadmap and AI recommendations.

#### Acceptance Criteria

1. WHEN an authenticated user with `onboarded: false` submits valid onboarding data (branch, current_year in ['1','2','3','4'], career_goal), THE System SHALL update the user document with those values and set `onboarded: true`
2. WHEN an onboarding submission is made by a user who already has `onboarded: true`, THE System SHALL process the update as a profile edit and SHALL return the updated user without altering the `onboarded` flag
3. WHEN an authenticated user calls `GET /api/v1/auth/me`, THE System SHALL return the current user document with all profile fields and SHALL NOT include `password_hash` in the response
4. WHEN an authenticated user calls `POST /api/v1/auth/update-me` with valid partial user data, THE System SHALL apply the updates and return the updated User object
5. WHEN `current_year` is updated to a value outside ['1','2','3','4'], THEN THE System SHALL return HTTP 400 with a descriptive validation error

---

### Requirement 7: Learning Roadmaps

**User Story:** As a student, I want to browse and follow learning roadmaps tailored to my career goal and academic year, so that I have a structured path to placement readiness.

#### Acceptance Criteria

1. WHEN a request is made to `GET /api/v1/roadmaps` with `domain` and `year` query parameters, THE System SHALL return only roadmaps matching both filters
2. WHEN a request is made to `GET /api/v1/roadmaps` with `page` and `limit` query parameters, THE System SHALL return a paginated response `{ data, total, page, limit, totalPages }` where `totalPages = Math.ceil(total / limit)`
3. THE System SHALL enforce that `limit` is between 1 and 100 inclusive, defaulting to 20, and that `page` defaults to 1
4. WHEN an authenticated user marks a roadmap task as complete by calling the task-completion endpoint, THE System SHALL add the `completedTaskId` to the user's `completed_tasks` array for that roadmap (idempotent) and update `progress_percent` to `(completed_tasks.length / total_tasks.length) * 100`
5. WHEN a roadmap task is marked complete, THE System SHALL award the task's `xp_reward` to the user via the XP Engine only if the task has not been previously completed by that user
6. WHEN a roadmap task is marked complete a second time by the same user, THE XP_Engine SHALL NOT award additional XP and the `progress_percent` SHALL remain unchanged
7. IF a referenced `roadmapId` does not exist in the roadmaps collection, THEN THE System SHALL return HTTP 404 with error code `ROADMAP_NOT_FOUND`
8. WHILE a user's roadmap progress is being updated, THE System SHALL ensure `progress_percent` remains within the closed interval [0, 100]

---

### Requirement 8: XP, Levels, and Streaks (Gamification)

**User Story:** As a student, I want to earn XP for completing learning activities and see my level and streak grow, so that I stay motivated throughout my learning journey.

#### Acceptance Criteria

1. WHEN `awardXP(userId, action, xpAmount)` is called with a positive `xpAmount`, THE XP_Engine SHALL atomically increment `user.xp` by `xpAmount`, guaranteeing that `user.xp_new >= user.xp_old`
2. THE XP_Engine SHALL maintain the invariant `user.level === Math.floor(user.xp / 1000) + 1` at all times; the level value SHALL be recomputed after every XP award
3. WHEN `awardXP` results in a level increase, THE System SHALL include `levelUp: true` in the response payload
4. WHEN `awardXP` is called, THE System SHALL create a corresponding `UserXP` ledger entry recording the `user_id`, `action`, `xp`, and `description`
5. WHEN a user's `last_active` date is updated, THE XP_Engine SHALL compute the new streak: returning `user.streak + 1` if `last_active` was yesterday, `user.streak` if `last_active` is today, and `1` if `last_active` was two or more days ago
6. THE XP_Engine SHALL guarantee that `computeStreak(user)` never returns a value greater than `user.streak + 1` for any single invocation
7. WHEN `xpAmount` is zero or negative, THEN THE XP_Engine SHALL return HTTP 400 with error code `INVALID_XP_AMOUNT`

---

### Requirement 9: AI Mentor and AI Features

**User Story:** As a student, I want to ask an AI mentor questions about my learning path and career goals, so that I receive personalized guidance backed by relevant platform content.

#### Acceptance Criteria

1. WHEN an authenticated user sends a non-empty message (max 4,000 characters) to `POST /api/v1/ai/mentor`, THE AI_Service SHALL return a non-empty, markdown-formatted response string
2. WHEN an AI request is received, THE System SHALL compute a SHA-256 hash of `feature + ':' + userId + ':' + normalizedPrompt` and look up the Cache before calling the Gemini API
3. WHEN a cache entry exists for a given hash within the 24-hour TTL, THE AI_Service SHALL return the cached response without calling the Gemini API
4. WHEN no cache entry exists, THE RAG_Engine SHALL query the appropriate collections (roadmaps, projects, or notes) based on the `feature` parameter and inject the result into the prompt before calling the Gemini API
5. WHEN the Gemini API call succeeds on a cache miss, THE System SHALL store the response in the Cache collection with a TTL of 24 hours
6. WHEN two AI requests with identical `feature`, `userId`, and normalized `prompt` are made within the 24-hour TTL window, THE AI_Service SHALL return identical response strings for both requests
7. IF the Gemini API returns an error or is unreachable, THEN THE AI_Service SHALL return HTTP 502 with error code `AI_UNAVAILABLE`
8. WHEN a prompt exceeds 4,000 characters, THEN THE AI_Service SHALL return HTTP 400 with error code `PROMPT_TOO_LONG`
9. WHEN the `feature` parameter is `'mentor'`, THE RAG_Engine SHALL query roadmaps matching the user's `career_goal` and `current_year` for context injection
10. WHEN the `feature` parameter is `'skill-gap'`, THE RAG_Engine SHALL query up to 5 roadmaps matching the user's `career_goal` for context injection
11. WHEN the `feature` parameter is `'recommend-projects'`, THE RAG_Engine SHALL query up to 10 projects matching the user's `career_goal` ordered by ascending difficulty for context injection

---

### Requirement 10: Notes Hub — File Upload and Management

**User Story:** As a student or mentor, I want to upload PDF study notes and access notes shared by others, so that I can benefit from curated learning resources.

#### Acceptance Criteria

1. WHEN an authenticated user submits a `multipart/form-data` request to `POST /api/v1/notes/upload` with a valid PDF file (MIME type `application/pdf`, max 20MB), a non-empty title (max 200 chars), and a category, THE System SHALL upload the file to Cloudinary under the `path2tech/notes/` folder and create a `Note` document with `pdf_url` set to the Cloudinary `secure_url`
2. THE System SHALL NOT store binary file data in MongoDB; only the Cloudinary `secure_url` SHALL be persisted in the `pdf_url` field
3. FOR ALL Note, ResumeTemplate, and LiveClass documents, every `*_url` field SHALL contain a valid Cloudinary HTTPS URL matching the pattern `https://res.cloudinary.com/...`
4. WHEN a file exceeding 20MB is submitted, THEN THE System SHALL return HTTP 413 with error code `FILE_TOO_LARGE`
5. WHEN a file with a MIME type other than `application/pdf` is submitted to the notes upload endpoint, THEN THE System SHALL return HTTP 415 with error code `INVALID_FILE_TYPE`
6. IF the Cloudinary upload fails, THEN THE System SHALL return HTTP 502 with error code `UPLOAD_FAILED` and SHALL NOT create a Note document in MongoDB
7. WHEN a note is retrieved, THE System SHALL increment the `download_count` field of the corresponding Note document

---

### Requirement 11: Coding Practice

**User Story:** As a student, I want to solve coding problems and submit solutions, so that I can practice algorithms and earn XP for correct solutions.

#### Acceptance Criteria

1. WHEN a coding problem submission is received at `POST /api/v1/coding-problems/submit` with a valid `problem_id`, a supported `language`, and non-empty code (max 50KB), THE System SHALL execute the code against all non-hidden test cases and return `{ passed, total, results, xp_awarded }`
2. WHEN a submission passes all test cases and it is the first fully-passing submission by the user for that problem, THE XP_Engine SHALL award the problem's `xp_reward` via `awardXP`
3. WHEN a submission passes all test cases but the user has previously submitted a fully-passing solution for the same problem, THE XP_Engine SHALL NOT award additional XP
4. THE System SHALL ensure the `results` array in the submission response contains exactly one entry per non-hidden test case, with each entry indicating pass/fail status
5. IF the referenced `problem_id` does not exist in the coding_problems collection, THEN THE System SHALL return HTTP 404 with error code `PROBLEM_NOT_FOUND`

---

### Requirement 12: Live Learning

**User Story:** As a student, I want to enroll in live classes and access recorded sessions, so that I can learn directly from instructors and revisit content at my own pace.

#### Acceptance Criteria

1. WHEN an authenticated student calls `POST /api/v1/live-classes/enroll/:id`, THE System SHALL add the student's `_id` to the `enrolled_students` array of the LiveClass document
2. WHEN enrollment is attempted for a LiveClass where `enrolled_students.length >= max_students` and `max_students` is defined, THEN THE System SHALL return HTTP 409 with error code `CLASS_FULL`
3. WHEN the same student attempts to enroll in a class they are already enrolled in, THE System SHALL treat the request as idempotent and return a success response without duplicating the student's `_id`
4. WHEN a LiveClass recording is added by the instructor or admin via `PUT /api/v1/live-classes/:id`, THE System SHALL store the recording as a Cloudinary URL in `recording_url`

---

### Requirement 13: Portfolio and Application Tracker

**User Story:** As a student, I want to manage my portfolio projects and track internship applications, so that I can present my work professionally and stay organized in my job search.

#### Acceptance Criteria

1. WHEN an authenticated student creates a PortfolioProject with `POST /api/v1/portfolio`, THE System SHALL create a document with the provided fields and associate it with the student's `user_id`
2. WHEN a PortfolioProject creation or update request includes a request for an AI-generated description, THE AI_Service SHALL call the Gemini API to generate an `ai_description` and store it in the `ai_description` field
3. WHEN an InternshipApplication status is updated, THE System SHALL only accept transitions within the valid set: `['saved', 'applied', 'interviewing', 'offered', 'rejected']`; any value outside this set SHALL result in HTTP 400 with error code `INVALID_STATUS`
4. WHEN an authenticated student retrieves their InternshipApplications, THE System SHALL return only applications where `user_id` matches the authenticated user's `_id`

---

### Requirement 14: Admin Portal and Platform Settings

**User Story:** As a platform admin, I want to manage platform-wide settings, feature flags, and content, so that I can control the user experience and operational behavior of Path2Tech.

#### Acceptance Criteria

1. WHEN an admin calls `GET /api/v1/admin/settings`, THE System SHALL return the current `AdminSettings` document including theme, AI configuration, homepage content, and feature flags
2. WHEN an admin calls `PUT /api/v1/admin/settings` with a valid partial `AdminSettings` payload, THE System SHALL persist the changes and return the updated `AdminSettings` document
3. WHEN an admin toggles a feature flag via `PUT /api/v1/admin/feature-flags`, THE System SHALL update the `feature_flags` map in `AdminSettings` and immediately reflect the change for subsequent requests
4. WHEN an admin calls `GET /api/v1/admin/stats`, THE System SHALL return aggregated platform statistics (total users, active users, total XP awarded, total problems solved, etc.)
5. WHEN a non-admin user calls any route under `/api/v1/admin/*`, THE RBAC middleware SHALL return HTTP 403 with error code `FORBIDDEN` before any data is read or written (per Requirement 5)

---

### Requirement 15: Announcements

**User Story:** As a platform admin, I want to create and manage announcements displayed to all users, so that I can communicate important platform updates and events.

#### Acceptance Criteria

1. WHEN an admin creates an announcement via `POST /api/v1/announcements`, THE System SHALL store the announcement with `is_active: true` and the provided `type` ('info', 'warning', or 'success')
2. WHEN the frontend calls `GET /api/v1/announcements/active`, THE System SHALL return only announcements where `is_active: true` and either `expires_at` is null or `expires_at` is in the future
3. WHEN an admin sets `is_active: false` on an announcement via `PUT /api/v1/announcements/:id`, THE System SHALL exclude that announcement from all subsequent calls to `GET /api/v1/announcements/active`

---

### Requirement 16: Security and Input Validation

**User Story:** As a platform operator, I want all API inputs to be validated and security best practices enforced, so that the platform is resilient against common attack vectors.

#### Acceptance Criteria

1. THE System SHALL validate all request bodies against their corresponding Zod schemas before any business logic is executed; schema violations SHALL result in HTTP 400 with descriptive field-level error messages
2. THE System SHALL apply `helmet.js` HTTP security headers (including CSP, HSTS, and X-Frame-Options) to all API responses
3. THE System SHALL enforce CORS to allow requests only from the configured Vercel deployment domain when `credentials: true`
4. WHEN an AI endpoint receives more than 30 requests per minute from the same authenticated user, THE Auth_Service SHALL return HTTP 429 with error code `RATE_LIMITED`
5. THE System SHALL never interpolate user-supplied values directly into MongoDB query objects; all queries SHALL use Mongoose schema-enforced typed fields

---

### Requirement 17: Health Check

**User Story:** As a DevOps engineer, I want a health check endpoint, so that deployment platforms can verify the API is running correctly.

#### Acceptance Criteria

1. WHEN `GET /api/v1/health` is called, THE System SHALL return HTTP 200 with a JSON body indicating service status
2. THE health endpoint SHALL NOT require authentication
