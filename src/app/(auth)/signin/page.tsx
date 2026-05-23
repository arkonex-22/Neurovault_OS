"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";
import { Brain, CheckCircle2, Loader2 } from "lucide-react";

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push(callbackUrl);
  };

  return (
    <div className="premium-surface w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
      <div className="relative z-10 flex items-center gap-3">
        <div className="rounded-2xl bg-violet-400/10 p-3 text-violet-200">
          <Brain size={22} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-200/70">NeuroVault_OS</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-white/45">Enter your private study workspace.</p>
        </div>
      </div>

      <div className="relative z-10 mt-7 grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/55">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-300" />
          Notes, tasks, and AI history stay scoped to your account.
        </div>
      </div>

      <form onSubmit={submit} className="relative z-10 mt-8 space-y-4">
        <label className="block">
          <span className="text-sm text-white/50">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-violet-300/40 focus:bg-black/30"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm text-white/50">Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Your password"
            className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-violet-300/40 focus:bg-black/30"
            required
          />
        </label>

        {error && <p className="text-sm text-red-300">{error}</p>}

        <button
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-white text-sm font-medium text-black transition hover:opacity-90 disabled:opacity-50"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          Sign in
        </button>
      </form>

      <p className="relative z-10 mt-6 text-center text-sm text-white/45">
        New here?{" "}
        <Link href="/signup" className="text-violet-200 hover:text-white">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignInContent />
    </Suspense>
  );
}
