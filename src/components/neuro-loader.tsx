import { Sparkles } from "lucide-react";

type NeuroLoaderProps = {
  label?: string;
};

export default function NeuroLoader({ label = "Preparing your workspace" }: NeuroLoaderProps) {
  return (
    <main className="landing-reference-font relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050713] px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(139,92,246,0.20),transparent_24%),radial-gradient(circle_at_75%_65%,rgba(34,211,238,0.08),transparent_28%),linear-gradient(180deg,#02040c_0%,#080617_55%,#04040d_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.014)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.24),transparent_68%)] blur-2xl" />

      <section className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-violet-300/15" />
          <div className="neuro-loader-orbit absolute inset-3 rounded-full border border-violet-300/25 border-t-violet-200/90" />
          <div className="neuro-loader-orbit-reverse absolute inset-8 rounded-full border border-cyan-200/15 border-b-cyan-200/70" />
          <div className="absolute h-20 w-20 rounded-full bg-[radial-gradient(circle,#a78bfa_0%,#7c3aed_45%,transparent_72%)] blur-sm" />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.05] shadow-[0_0_44px_rgba(139,92,246,0.38)] backdrop-blur-xl">
            <Sparkles size={28} className="text-violet-100" />
          </div>
        </div>

        <p className="mt-7 text-xs font-medium uppercase tracking-[0.28em] text-violet-200/70">
          NeuroVault_OS
        </p>
        <h1 className="mt-3 text-2xl font-medium tracking-[-0.025em] text-white">
          {label}
        </h1>
        <div className="mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-white/[0.06]">
          <div className="neuro-loader-bar h-full w-1/2 rounded-full bg-gradient-to-r from-violet-500 via-violet-300 to-cyan-200" />
        </div>
      </section>
    </main>
  );
}
