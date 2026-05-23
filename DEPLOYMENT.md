# NeuroVault_OS Deployment Checklist

## Required Production Environment Variables

Set these in your hosting provider before deploying:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/neurovault_os?retryWrites=true&w=majority
MONGODB_DB=neurovault_os
AUTH_SECRET=<long-random-secret>
NEXTAUTH_SECRET=<same-long-random-secret>
AUTH_URL=https://your-domain.com
NEXTAUTH_URL=https://your-domain.com
AI_PROVIDER=local
```

Use `AI_PROVIDER=local` for free deployment. It keeps the assistant and summaries working with a local fallback response instead of crashing when Ollama is unavailable.

## Optional AI Providers

For local desktop Ollama:

```bash
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b
```

For hosted xAI/Grok:

```bash
AI_PROVIDER=xai
XAI_API_KEY=<your-key>
XAI_MODEL=grok-4
XAI_BASE_URL=https://api.x.ai/v1
```

## MongoDB Atlas

1. Create a database user.
2. Add your deployment platform IP access, or use `0.0.0.0/0` while testing.
3. Use a database name such as `neurovault_os`.
4. Confirm the URI starts with `mongodb+srv://`.

## Pre-Deploy Commands

```bash
npm run validate:env
npm run lint
npm run build
```

Or run the combined deployment check:

```bash
npm run check:deploy
```

## Post-Deploy Smoke Tests

1. Open `/` and confirm the public landing page loads.
2. Open `/api/health` and confirm `ok: true`.
3. Create a new account from `/signup`.
4. Sign in from `/signin`.
5. Create a note.
6. Create a task.
7. Open the AI assistant and confirm it replies. With `AI_PROVIDER=local`, the response should mention local fallback mode.

## Important Production Notes

- Do not use `localhost` for `NEXTAUTH_URL` or `AUTH_URL` in production.
- Ollama running on your laptop is not reachable from Vercel or most cloud hosts.
- Local file auth fallback is disabled in production. MongoDB must be configured.
- API routes return `401` for unauthenticated production access.
