"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  CheckCircle2,
  Fingerprint,
  Lock,
  Loader2,
  Mail,
  Orbit,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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
    <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#070117]/56 shadow-[0_34px_120px_rgba(0,0,0,0.52)] backdrop-blur-2xl lg:min-h-[720px] lg:grid-cols-[1.06fr_0.94fr]">
      <section className="relative hidden overflow-hidden border-r border-white/10 bg-[#070117] p-8 lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_38%_38%,rgba(83,45,132,0.24),transparent_30%),radial-gradient(circle_at_52%_46%,rgba(46,22,91,0.42),transparent_38%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(175,119,213,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(175,119,213,0.014)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
        <div className="auth-scanline absolute left-0 top-0 h-32 w-full" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200 shadow-[0_0_32px_rgba(226,168,254,0.24)]">
            <Sparkles size={19} />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">NeuroVault_OS</p>
            <p className="text-xs text-white/38">AI-native knowledge system</p>
          </div>
        </div>

        <motion.div
          animate={{ rotate: 360, scale: [1, 1.04, 1] }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
          className="premium-ring absolute left-[48%] top-[43%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-38"
        />
        <motion.div
          animate={{ rotate: -360, scale: [0.96, 1.05, 0.96] }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="premium-ring absolute left-[48%] top-[43%] h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 opacity-28"
        />

        <motion.div
          animate={{ y: [0, -18, 0], rotateX: [0, 4, 0], rotateY: [0, -7, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="premium-surface absolute left-12 top-[30%] z-20 w-[330px] overflow-hidden rounded-3xl border border-[#AF77D5]/14 bg-[#120632]/72 p-5 backdrop-blur-2xl"
        >
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#532D84] to-[#7E4EAC] text-white shadow-[0_18px_45px_rgba(46,22,91,0.5)]">
                <Brain size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Vault Operator</p>
                <p className="text-xs text-white/45">Local AI ready</p>
              </div>
            </div>

            <span className="rounded-full border border-[#AF77D5]/18 bg-[#532D84]/16 px-3 py-1 text-[10px] font-medium text-[#AF77D5]">
              ONLINE
            </span>
          </div>

          <div className="relative z-10 mt-5">
            <div className="flex items-center justify-between text-[11px] text-white/42">
              <span>Workspace sync</span>
              <span>92%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#120632]/60">
              <motion.div
                animate={{ x: ["-25%", "0%", "-25%"] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-[92%] rounded-full bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC]"
              />
            </div>
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-3 gap-2">
            {["Notes", "Tasks", "AI"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-[#120632]/48 px-3 py-2 text-center text-[11px] text-white/55">
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="auth-terrain absolute inset-x-0 bottom-0 h-[46%] opacity-38 blur-[0.2px] [animation:auth-wave_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-[#070117] via-[#070117]/68 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md pb-8"
          >
            <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[#AF77D5]/18 bg-[#532D84]/16 px-3 py-1 text-xs font-medium text-[#AF77D5]">
              <Orbit size={14} />
              Premium study command layer
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-white">
              Your knowledge journey starts here.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/52">
              Sign in to command notes, tasks, and local AI workflows inside one cinematic workspace.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative flex items-center justify-center overflow-hidden p-6 sm:p-8 lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_22%,rgba(83,45,132,0.24),transparent_34%),radial-gradient(circle_at_30%_88%,rgba(46,22,91,0.30),transparent_30%)]" />

        <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-[#AF77D5]/14 bg-[#070117]/68 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.52),0_0_70px_rgba(83,45,132,0.16)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_100px_rgba(0,0,0,0.56),0_0_90px_rgba(83,45,132,0.22)] sm:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(126,78,172,0.18),transparent_34%),radial-gradient(circle_at_90%_12%,rgba(83,45,132,0.24),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.055),transparent_34%)]" />
          <div className="pointer-events-none absolute -right-20 -top-24 h-60 w-60 rounded-full bg-[#532D84]/24 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-8 h-52 w-52 rounded-full bg-[#532D84]/16 blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-400/10 p-3 text-violet-200 shadow-[0_0_34px_rgba(83,45,132,0.22)]">
                <Fingerprint size={22} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-200/70">NeuroVault_OS</p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight">Welcome back</h1>
                <p className="mt-1 text-sm text-white/45">Ready to continue your system?</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 rounded-2xl border border-[#AF77D5]/12 bg-[#120632]/52 p-1 text-sm">
              <button className="rounded-xl bg-[#532D84]/55 px-4 py-3 font-medium text-white shadow-[0_0_28px_rgba(83,45,132,0.25)]">
                Login
              </button>
              <Link
                href="/signup"
                className="rounded-xl px-4 py-3 text-center font-medium text-white/45 transition hover:bg-[#532D84]/16 hover:text-white"
              >
                Sign Up
              </Link>
            </div>

            <div className="mt-7 grid gap-3 rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm text-white/55">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-300" />
                Notes, tasks, and AI history stay scoped to your account.
              </div>
            </div>

            <form onSubmit={submit} className="mt-7 space-y-4">
              <label className="block">
                <span className="text-sm text-white/50">Email Address</span>
                <div className="mt-2 flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-[#120632]/58 px-4 transition focus-within:border-violet-300/40 focus-within:bg-[#070117]/56">
                  <Mail size={16} className="text-white/35" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="hero@example.com"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/28"
                    required
                  />
                </div>
              </label>

              <label className="block">
                <span className="flex items-center justify-between gap-3 text-sm text-white/50">
                  Password
                  <span className="text-xs text-violet-200/70">Secure vault access</span>
                </span>
                <div className="mt-2 flex h-12 items-center gap-3 rounded-2xl border border-white/10 bg-[#120632]/58 px-4 transition focus-within:border-violet-300/40 focus-within:bg-[#070117]/56">
                  <Lock size={16} className="text-white/35" />
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Your password"
                    className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/28"
                    required
                  />
                </div>
              </label>

              {error && (
                <p className="rounded-2xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">
                  {error}
                </p>
              )}

              <motion.button
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] text-sm font-semibold text-white shadow-[0_18px_48px_rgba(83,45,132,0.28)] transition hover:opacity-95 disabled:opacity-50"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                Enter Vault
              </motion.button>
            </form>

            <div className="mt-7 flex items-center gap-4 text-xs text-white/35">
              <div className="h-px flex-1 bg-white/10" />
              Protected workspace
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm text-white/55">
                <ShieldCheck size={16} className="mb-2 text-emerald-300" />
                Mongo-backed data
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm text-white/55">
                <Sparkles size={16} className="mb-2 text-violet-200" />
                Local AI capable
              </div>
            </div>

            <p className="mt-7 text-center text-sm text-white/45">
              New here?{" "}
              <Link href="/signup" className="text-violet-200 hover:text-white">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </section>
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
