"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Folder,
  LayoutDashboard,
  LockKeyhole,
  NotebookPen,
  Play,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  SunMedium,
} from "lucide-react";

const navItems = ["Features", "How it Works", "Pricing", "About"];

const sidebarItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Notes", icon: NotebookPen },
  { label: "Tasks", icon: ClipboardList },
  { label: "AI Assistant", icon: Bot },
  { label: "Collections", icon: Folder },
  { label: "Calendar", icon: CalendarDays },
  { label: "Settings", icon: Settings },
];

const statCards = [
  { label: "Notes", value: "128", delta: "+12%", tone: "text-violet-200" },
  { label: "Tasks", value: "18", delta: "-5%", tone: "text-rose-300" },
  { label: "AI Summaries", value: "43", delta: "+21%", tone: "text-emerald-300" },
];

const notes = [
  { title: "Machine Learning Basics", meta: "Updated 2h ago", tone: "border-blue-300/40 bg-blue-400/15 text-blue-200" },
  { title: "Neural Networks Guide", meta: "Updated 5h ago", tone: "border-pink-300/40 bg-pink-400/15 text-pink-200" },
  { title: "Data Structures Notes", meta: "Updated 1d ago", tone: "border-lime-300/40 bg-lime-400/15 text-lime-200" },
];

const featureStrip = [
  { title: "AI Summaries", desc: "Instant, smart summaries", icon: Sparkles, glow: "from-violet-500/35 to-violet-300/10" },
  { title: "Semantic Search", desc: "Find by meaning, not just keywords", icon: Search, glow: "from-blue-500/35 to-cyan-300/10" },
  { title: "Task Management", desc: "Plan, track, and stay productive", icon: CheckCircle2, glow: "from-emerald-400/30 to-cyan-300/10" },
  { title: "Smart Collections", desc: "Organize everything beautifully", icon: Folder, glow: "from-fuchsia-500/30 to-orange-300/10" },
  { title: "Secure & Private", desc: "Your data, always protected", icon: ShieldCheck, glow: "from-pink-500/30 to-violet-300/10" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070b12] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_53%_29%,rgba(167,139,250,0.20),transparent_20%),radial-gradient(circle_at_78%_55%,rgba(34,211,238,0.08),transparent_26%),linear-gradient(180deg,#050711_0%,#080718_50%,#050510_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.014)_1px,transparent_1px)] bg-[size:54px_54px] opacity-40" />
      <div className="absolute left-[44%] top-[13%] h-72 w-72 rounded-full bg-violet-500/20 blur-[92px]" />
      <div className="absolute -bottom-24 left-0 right-0 h-72 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.28),transparent_62%)] blur-2xl" />

      <motion.div
        aria-hidden
        animate={{ y: [0, -16, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[45%] top-[18%] h-40 w-40 rounded-full bg-[radial-gradient(circle_at_30%_30%,#c4b5fd,#7c3aed_38%,#111827_72%)] shadow-[0_0_80px_rgba(139,92,246,0.42)]"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[42%] top-[39%] h-12 w-12 rounded-full border border-violet-300/30 bg-violet-400/12 shadow-[0_0_36px_rgba(167,139,250,0.28)]"
      />
      <div className="absolute bottom-0 left-0 right-0 h-[32%] bg-[linear-gradient(162deg,transparent_0_24%,rgba(80,70,170,0.20)_25%,transparent_26%_38%,rgba(167,139,250,0.16)_39%,transparent_40%),linear-gradient(180deg,transparent,#050510_84%)] [clip-path:polygon(0_78%,8%_62%,17%_75%,28%_50%,39%_69%,48%_43%,59%_72%,70%_47%,83%_66%,100%_31%,100%_100%,0_100%)]" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1540px] flex-col px-7 py-7 sm:px-10 lg:px-14">
        <header className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-10 w-10 text-violet-300">
                <span className="absolute left-0 top-0 h-10 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-violet-500 shadow-[0_0_24px_rgba(167,139,250,0.55)] [transform:rotate(28deg)]" />
                <span className="absolute left-4 top-0 h-10 w-1 rounded-full bg-gradient-to-b from-violet-300 to-fuchsia-500 shadow-[0_0_24px_rgba(167,139,250,0.45)] [transform:rotate(-28deg)]" />
                <span className="absolute bottom-1 left-2 h-1 w-7 rounded-full bg-violet-400/80 [transform:rotate(28deg)]" />
              </div>
              <span className="text-2xl font-semibold tracking-tight">Neurovault_OS</span>
            </Link>
            <span className="hidden items-center gap-2 rounded-full border border-violet-400/50 bg-violet-400/10 px-4 py-2 text-sm font-medium text-violet-200 shadow-[0_0_32px_rgba(167,139,250,0.16)] sm:flex">
              <Sparkles size={14} />
              AI-Powered
            </span>
          </div>

          <nav className="hidden items-center gap-14 text-base text-white/72 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/signin"
              className="hidden h-14 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-white/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition hover:bg-white/[0.07] sm:flex"
              aria-label="Open login"
            >
              <SunMedium size={18} />
              <span className="text-lg leading-none">+</span>
            </Link>
            <Link
              href="/signup"
              className="flex h-14 items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 px-7 text-base font-semibold shadow-[0_18px_50px_rgba(139,92,246,0.38)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_70px_rgba(139,92,246,0.48)]"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-12 pb-10 pt-16 lg:grid-cols-[0.88fr_1.12fr] lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20"
          >
            <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-violet-400/45 bg-violet-400/10 px-4 py-2 text-base text-white shadow-[0_0_34px_rgba(167,139,250,0.16)]">
              <Sparkles size={17} className="text-violet-200" />
              Your AI-native Student OS
            </div>

            <h1 className="max-w-3xl text-6xl font-black leading-[1.09] tracking-[-0.055em] text-white sm:text-7xl xl:text-[5.6rem]">
              Study Smarter.
              <br />
              Organize Better.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                Achieve More.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-xl leading-9 text-white/62">
              Neurovault_OS combines the power of AI with intelligent organization to help you capture knowledge,
              manage tasks, and stay focused.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <Link
                href="/signup"
                className="inline-flex h-16 items-center justify-center gap-3 rounded-3xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 px-10 text-lg font-semibold shadow-[0_22px_60px_rgba(139,92,246,0.36)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(139,92,246,0.48)]"
              >
                Enter Your Workspace
                <ArrowRight size={22} />
              </Link>
              <Link
                href="/signin"
                className="inline-flex h-16 items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.03] px-8 text-lg font-medium text-white/86 backdrop-blur-xl transition hover:bg-white/[0.07]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#070b12]">
                  <Play size={15} fill="currentColor" />
                </span>
                Watch Demo
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 48, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: -4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative hidden min-h-[560px] origin-center lg:block"
          >
            <div className="absolute -right-6 top-14 h-[560px] w-[760px] rounded-[2rem] border border-violet-300/35 bg-[#090c18]/88 shadow-[0_40px_120px_rgba(0,0,0,0.52),0_0_90px_rgba(139,92,246,0.28)] backdrop-blur-2xl">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_75%_82%,rgba(139,92,246,0.28),transparent_28%),radial-gradient(circle_at_48%_22%,rgba(34,211,238,0.10),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_34%)]" />
              <div className="absolute left-0 top-0 h-full w-36 rounded-l-[2rem] border-r border-white/10 bg-black/20 p-7">
                <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-400/12 text-violet-200">
                  <Sparkles size={22} />
                </div>
                <div className="space-y-4">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] ${
                          item.active ? "bg-violet-500/25 text-white" : "text-white/62"
                        }`}
                      >
                        <Icon size={13} />
                        {item.label}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative ml-36 p-8">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-2xl font-semibold italic">Dashboard</h2>
                  <div className="flex gap-3">
                    <span className="h-9 w-9 rounded-xl border border-white/10 bg-white/[0.03]" />
                    <span className="h-9 w-9 rounded-xl border border-white/10 bg-white/[0.03]" />
                  </div>
                </div>

                <div className="grid grid-cols-[1.15fr_0.7fr_0.7fr_0.85fr] gap-4">
                  <div className="rounded-2xl border border-violet-300/20 bg-violet-500/13 p-5">
                    <div className="flex justify-between text-sm text-white/72">
                      <span>Welcome back,</span>
                      <ArrowRight size={16} className="-rotate-45" />
                    </div>
                    <p className="mt-3 text-2xl font-semibold">Alex</p>
                    <p className="mt-4 text-xs text-white/54">Ready to continue your journey?</p>
                  </div>
                  {statCards.map((card) => (
                    <div key={card.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                      <div className="flex items-center justify-between text-xs text-white/64">
                        {card.label}
                        <ArrowRight size={13} />
                      </div>
                      <p className="mt-4 text-3xl font-semibold">{card.value}</p>
                      <p className={`mt-4 text-xs ${card.tone}`}>{card.delta}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-[1fr_1.05fr] gap-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="font-medium">Recent Notes</h3>
                      <ArrowRight size={15} />
                    </div>
                    <div className="space-y-4">
                      {notes.map((note) => (
                        <div key={note.title} className="flex items-center gap-3">
                          <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${note.tone}`}>
                            <Folder size={16} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-medium">{note.title}</span>
                            <span className="block text-[10px] text-white/40">{note.meta}</span>
                          </span>
                          <ArrowRight size={13} className="text-white/42" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-violet-300/25 bg-violet-500/12 p-5">
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">AI Assistant</h3>
                        <p className="mt-4 text-sm text-white/55">How can I help you today?</p>
                      </div>
                      <ArrowRight size={15} />
                    </div>
                    <div className="absolute bottom-5 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#c4b5fd_0%,#8b5cf6_40%,transparent_71%)] blur-sm" />
                    <div className="absolute bottom-8 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border border-violet-200/30 bg-violet-400/20 text-violet-100 shadow-[0_0_50px_rgba(139,92,246,0.6)]">
                      <Bot size={48} />
                    </div>
                    <span className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/20">
                      <ArrowRight size={20} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div id="features" className="relative z-20 rounded-[1.7rem] border border-white/10 bg-white/[0.035] p-7 shadow-[0_24px_90px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
          <div className="grid gap-6 md:grid-cols-5">
            {featureStrip.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex gap-5 border-white/10 md:border-r md:pr-6 last:md:border-r-0">
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${feature.glow} text-white shadow-[0_0_38px_rgba(139,92,246,0.24)]`}>
                    <Icon size={31} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-3 text-base leading-7 text-white/58">{feature.desc}</p>
                  </div>
                  {index === featureStrip.length - 1 && <LockKeyhole className="sr-only" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-20 flex flex-wrap items-center justify-center gap-7 py-10 text-base text-white/45">
          <span>Trusted by students who want to be 1% better every day.</span>
          <span className="hidden h-7 w-px bg-white/12 sm:block" />
          <div className="flex -space-x-3">
            {["A", "N", "S", "R"].map((avatar, index) => (
              <span
                key={avatar}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#070b12] bg-gradient-to-br from-violet-300 to-cyan-200 text-sm font-bold text-[#070b12]"
                style={{ zIndex: 10 - index }}
              >
                {avatar}
              </span>
            ))}
          </div>
          <strong className="bg-gradient-to-r from-fuchsia-300 to-violet-300 bg-clip-text text-2xl text-transparent">2K+</strong>
          <span>students and counting</span>
        </div>
      </section>
    </main>
  );
}
