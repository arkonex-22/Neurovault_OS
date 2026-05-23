"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Brain, CheckCircle2, Loader2 } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    setLoading(false);

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      setError(typeof body.error === "string" ? body.error : "Could not create account.");
      return;
    }

    router.push("/signin");
  };

  return (
    <div className="premium-surface w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#532D84]/16 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
      <div className="relative z-10 flex items-center gap-3">
        <div className="rounded-2xl bg-violet-400/10 p-3 text-violet-200">
          <Brain size={22} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-200/70">NeuroVault_OS</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Create account</h1>
          <p className="mt-1 text-sm text-white/45">Start building your knowledge OS.</p>
        </div>
      </div>

      <div className="relative z-10 mt-7 grid gap-3 rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm text-white/55">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-300" />
          Free local AI support works with Ollama when enabled.
        </div>
      </div>

      <form onSubmit={submit} className="relative z-10 mt-8 space-y-4">
        <label className="block">
          <span className="text-sm text-white/50">Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/48 px-4 text-sm text-white outline-none transition focus:border-violet-300/40 focus:bg-[#070117]/56"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm text-white/50">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/48 px-4 text-sm text-white outline-none transition focus:border-violet-300/40 focus:bg-[#070117]/56"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm text-white/50">Password</span>
          <input
            type="password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 8 characters"
            className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/48 px-4 text-sm text-white outline-none transition focus:border-violet-300/40 focus:bg-[#070117]/56"
            required
          />
        </label>

        {error && <p className="text-sm text-red-300">{error}</p>}

        <button
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          Create account
        </button>
      </form>

      <p className="relative z-10 mt-6 text-center text-sm text-white/45">
        Already have an account?{" "}
        <Link href="/signin" className="text-violet-200 hover:text-white">
          Sign in
        </Link>
      </p>
    </div>
  );
}
