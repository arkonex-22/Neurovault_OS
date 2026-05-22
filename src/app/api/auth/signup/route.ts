import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

import { createAuthUser } from "@/lib/auth-users";

const signupSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const payload = signupSchema.parse(await request.json());
    const email = payload.email.toLowerCase();
    const passwordHash = await bcrypt.hash(payload.password, 12);
    const result = await createAuthUser({
      name: payload.name,
      email,
      passwordHash,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 },
      );
    }

    return NextResponse.json({ ok: true, mode: result.mode }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create account.";

    if (
      message.includes("MONGODB_URI") ||
      message.includes("Invalid scheme") ||
      message.includes("connection string")
    ) {
      return NextResponse.json(
        {
          error:
            "MongoDB is not configured correctly. MONGODB_URI must start with mongodb:// or mongodb+srv://.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
