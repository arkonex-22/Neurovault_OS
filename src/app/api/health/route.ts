import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    ok: true,
    app: "NeuroVault_OS",
    environment: process.env.NODE_ENV ?? "development",
    checks: {
      mongodbConfigured: Boolean(process.env.MONGODB_URI),
      authSecretConfigured: Boolean(process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET),
      authUrlConfigured: Boolean(process.env.AUTH_URL ?? process.env.NEXTAUTH_URL),
      aiProvider: process.env.AI_PROVIDER ?? (process.env.XAI_API_KEY ? "xai" : "ollama"),
    },
  });
}
