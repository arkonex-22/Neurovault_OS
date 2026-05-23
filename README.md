# NeuroVault_OS

AI-native productivity OS for notes, study tasks, collections, and assistant workflows.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS 4
- Zustand for client UI state
- MongoDB Node.js driver for server persistence

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## MongoDB Setup

Create a MongoDB Atlas cluster and add the following values to `.env.local`:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/neurovault_os?retryWrites=true&w=majority
MONGODB_DB=neurovault_os
AUTH_SECRET=replace-with-a-long-random-secret
AUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-long-random-secret
NEXTAUTH_URL=http://localhost:3000
```

Generate a strong auth secret before production.

## AI Assistant Setup

The assistant can use Ollama locally for free, or xAI/Grok if you add paid API credits. If the configured provider is unavailable, the app falls back to a local workspace response so the UI still works.

Free production-safe fallback:

```bash
AI_PROVIDER=local
```

Free local Ollama setup:

```bash
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b
```

Then install/pull the model:

```bash
ollama pull llama3.2:3b
```

Optional xAI/Grok setup:

```bash
XAI_API_KEY=xai-your-key
XAI_MODEL=grok-4
XAI_BASE_URL=https://api.x.ai/v1
```

The app currently includes auth and data routes:

- `GET/POST /api/auth/[...nextauth]`
- `POST /api/auth/signup`

- `GET /api/health`
- `GET/POST/DELETE /api/assistant`
- `GET /api/notes`
- `POST /api/notes`
- `PATCH /api/notes/:id`
- `DELETE /api/notes/:id`
- `POST /api/notes/:id/summarize`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

Workspace routes are protected. Notes and tasks are scoped to the signed-in user id. If no session exists in API usage, routes fall back to `demo-user` only during local development. Production API access requires authentication.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the production environment checklist, MongoDB setup notes, AI provider options, and post-deploy smoke tests.

## MongoDB Collections

### `notes`

```ts
{
  userId: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  summary: string;
  pinned: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### `tasks`

```ts
{
  userId: string;
  title: string;
  context: string;
  due: string;
  status: "todo" | "done";
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
}
```

### `assistantMessages`

```ts
{
  userId: string;
  role: "assistant" | "user";
  content: string;
  mode: "ai" | "ollama" | "local";
  createdAt: Date;
  updatedAt: Date;
}
```

Recommended indexes:

```js
db.users.createIndex({ email: 1 }, { unique: true });
db.notes.createIndex({ userId: 1, updatedAt: -1 });
db.notes.createIndex({ userId: 1, category: 1 });
db.tasks.createIndex({ userId: 1, status: 1, updatedAt: -1 });
db.tasks.createIndex({ userId: 1, priority: 1, status: 1 });
db.assistantMessages.createIndex({ userId: 1, createdAt: 1 });
```

## Scripts

```bash
npm run lint
npm run build
npm run validate:env
```
