# AI2 Platform

> AI Automation Platform – MVP Monorepo

[![CI](https://github.com/773lawrence-dotcom/Ai2.0/actions/workflows/ci.yml/badge.svg)](https://github.com/773lawrence-dotcom/Ai2.0/actions/workflows/ci.yml)

## Overview

AI2 is a Node.js + TypeScript monorepo for building AI-powered automation workflows. It includes:

- 🤖 **LLM Orchestration** – abstract provider interface with OpenAI GPT-5.2 default (`EMERGENT_LLM_KEY`)
- 🔐 **JWT Auth** – roles: `admin`, `developer`, `user`; seed users included
- 🔌 **Plugin Runtime** – OpenAPI-inspired plugin manifest schema + registry
- ⚙️ **Workflow Engine** – compile NL plans → linear node graphs → execute plugin calls
- 👨‍💻 **Developer Hub** – Next.js frontend with Stripe integration placeholders
- ⚡ **Tony-Stark Hook** – command parser that routes `"Tony-Stark ..."` to the planner agent

## Structure

```
ai2-platform/
├── apps/
│   ├── api/              # Fastify REST API (port 3001)
│   └── web/              # Next.js 15 Developer Hub (port 3000)
├── packages/
│   ├── llm/              # @ai2/llm
│   ├── plugin-runtime/   # @ai2/plugin-runtime
│   └── workflow/         # @ai2/workflow
├── docs/                 # Architecture & API reference
└── .github/workflows/    # CI pipeline
```

## Quick Start

### Prerequisites
- Node.js >= 20
- npm >= 9

### Install

```bash
npm install
```

### Environment Variables

Create `apps/api/.env`:

```env
EMERGENT_LLM_KEY=your-openai-api-key
JWT_SECRET=your-jwt-secret
STRIPE_SECRET_KEY=your-stripe-key   # optional
PORT=3001
```

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Run in Development

```bash
# Start everything (requires turbo)
npm run dev

# Or individually:
cd apps/api && npm run dev    # API on :3001
cd apps/web && npm run dev    # Web on :3000
```

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

## API

See [docs/architecture.md](docs/architecture.md) for the full API reference.

### Login

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ai2.local","password":"Admin@123!"}'
```

### Tony-Stark Activation

```bash
curl -X POST http://localhost:3001/activate \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"command":"Tony-Stark search the web for AI news and summarize it"}'
```

## Docs

- [Architecture Overview](docs/architecture.md)
- [Plugin Manifest Reference](docs/plugin-manifest.md)

## Seed Users

| Email | Password | Role |
|-------|----------|------|
| admin@ai2.local | Admin@123! | admin |
| developer@ai2.local | Dev@123! | developer |
| user@ai2.local | User@123! | user |
