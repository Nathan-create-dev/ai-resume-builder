# AI Resume Builder Backend

A Node.js/Express backend for AI Resume Builder.

## Features
- User Auth (Signup/Login) with JWT & Bcrypt
- Resume Management (CRUD)
- AI Resume Generation (via OpenRouter/Groq)
- Stripe Webhook Support
- Database: Turso (SQLite) via `team-db` CLI

## Setup
1. Install dependencies: `npm install`
2. Create `.env` file (see `.env.example`)
3. Start server: `node index.js`

## API Endpoints
- `POST /api/auth/signup`: Create account
- `POST /api/auth/login`: Get JWT token
- `GET /api/resumes`: List user's resumes
- `POST /api/resumes`: Create new resume
- `GET /api/resumes/:id`: Get resume details
- `PUT /api/resumes/:id`: Update resume
- `POST /api/resumes/:id/generate`: Generate AI content
- `POST /api/webhooks/stripe`: Stripe payment notifications
