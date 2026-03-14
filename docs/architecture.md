# AI2 Platform – Architecture Overview

## Monorepo Structure

```
ai2-platform/
├── apps/
│   ├── api/          # Fastify REST API backend
│   └── web/          # Next.js 15 frontend (Developer Hub)
├── packages/
│   ├── llm/          # Abstract LLM provider + OpenAI GPT-5.2 default
│   ├── plugin-runtime/ # Plugin manifest schema + registry
│   └── workflow/     # Workflow planner & engine
└── docs/             # Platform documentation
```

## Packages

### `@ai2/llm`
Abstract LLM provider interface. The `LLMProvider` interface defines a single `complete(options)` method.

- **Default provider**: OpenAI GPT-5.2
- **API key env var**: `EMERGENT_LLM_KEY`
- **Factory**: `createLLMProvider('openai')`

### `@ai2/plugin-runtime`
OpenAPI-inspired plugin manifest schema and in-memory plugin registry.

- **`PluginManifest`** – describes a plugin with `id`, `name`, `version`, `actions[]`
- **`PluginRegistry`** – `register()`, `unregister()`, `list()`, `findByTag()`

### `@ai2/workflow`
Compiles natural-language plans into linear node graphs and executes them.

- **`WorkflowPlanner`** – sends the NL plan to the LLM and parses a JSON array of steps
- **`WorkflowEngine`** – iterates nodes, calls the executor, passes output forward

## API Routes

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/login` | None | Get JWT token |
| GET | `/auth/me` | Bearer | Current user |
| GET | `/plugins` | Bearer | List plugins |
| POST | `/plugins` | developer/admin | Register plugin |
| DELETE | `/plugins/:id` | admin | Remove plugin |
| POST | `/workflows/compile` | Bearer | Compile NL plan |
| POST | `/workflows/execute` | Bearer | Compile + execute |
| POST | `/activate` | Bearer | Tony-Stark hook |
| GET | `/developer/dashboard` | Bearer | Dev hub overview |
| GET | `/developer/billing` | Bearer | Stripe placeholder |
| POST | `/developer/billing/checkout` | Bearer | Checkout session |
| GET | `/health` | None | Health check |

## Authentication & Roles

JWT-based. Roles: `admin`, `developer`, `user`.

Seed users (development only):

| Email | Password | Role |
|-------|----------|------|
| admin@ai2.local | Admin@123! | admin |
| developer@ai2.local | Dev@123! | developer |
| user@ai2.local | User@123! | user |

## Tony-Stark Activation

`POST /activate` with `{ "command": "Tony-Stark <your instruction>" }` routes to the planner agent.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `EMERGENT_LLM_KEY` | Yes | OpenAI API key |
| `JWT_SECRET` | Yes | JWT signing secret |
| `STRIPE_SECRET_KEY` | No | Stripe billing key |
| `PORT` | No | API port (default 3001) |
| `NEXT_PUBLIC_API_URL` | No | Frontend API base URL |
