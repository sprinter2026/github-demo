# Learnly LMS

A lightweight learning management system modelled on the learner-facing experience of TalentLMS (dashboard, course catalog, lesson player, quizzes, certificates, leaderboard, admin panel). It is a clean-room re-implementation for demonstration: it does not copy TalentLMS code, assets or branding.

## Features

- **Learners:** sign up/sign in, catalog with search and category filter, enrol, lessons with progress, final quiz (70% pass mark), printable certificate, points, levels, badges, leaderboard.
- **Admins:** platform stats, publish/unpublish and delete courses, **AI course generator** (topic → full course with lessons and quiz, reviewed before publishing).
- **AI tutor** (optional): learners ask questions about the current lesson; answers are grounded in that lesson's text.

## Run

Requires Node.js 20+. No npm dependencies.

```bash
cp .env.example .env        # optional: add ANTHROPIC_API_KEY to enable AI features
npm start                   # http://localhost:3000
npm test
```

Demo accounts (seeded on first run):

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Learner | learner@learnly.test   | learner123  |
| Admin   | admin@learnly.test     | admin123    |

Change these before any real deployment.

## Model choice

| Feature | Model (default) | Why |
|---|---|---|
| AI tutor (short Q&A on one lesson) | `claude-haiku-5-5` | Short, grounded, low-stakes answers; lowest-cost tier. |
| Course generator (structured JSON) | `claude-haiku-5-5` | Structured output with server-side validation; upgrade only if quality is weak. |

Set `CLAUDE_MODEL=claude-sonnet-5-5` for higher-quality generation. **Quality has not been benchmarked here**: verify Haiku output on your own topics before relying on it. Current per-token prices are not stated in this repo and must be checked on the Anthropic pricing page.

Cost guards: `AI_HOURLY_LIMIT` caps AI calls per user per hour (default 30). Lessons are capped at 1 MB request size, AI requests time out after 60 s, and tutor history is limited to the last 6 messages.

## Architecture

```
server.js        HTTP server + REST routes (no framework)
lib/store.js     JSON file store (data/db.json), scrypt password hashing
lib/seed.js      Demo courses and users
lib/ai.js        Claude Messages API client (fetch, no SDK), input sanitising
public/          Single-page front end (vanilla JS, no build step)
test/            node:test API tests
```

## Security notes

- Passwords hashed with scrypt; session cookie is HttpOnly + SameSite=Lax.
- All mutating requests require an `X-Requested-With` header (basic CSRF protection).
- Quiz answer keys are never sent to the client.
- Static file serving is confined to `public/`.

## Limitations (be aware before production)

- Storage is a single JSON file: fine for a demo or small team, not for concurrent multi-instance deployment. Replace `lib/store.js` with a database.
- No email verification, password reset, rate limiting on login, or HTTPS (add via reverse proxy).
- No video or SCORM content; lessons are text.
- The AI tutor relies only on lesson text; it does not verify facts beyond the material.
