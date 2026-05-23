"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  ClipboardList,
  Folder,
  LayoutDashboard,
  NotebookPen,
  Play,
  RefreshCw,
  Search,
  Settings,
  Shield,
  Sparkles,
  SunMedium,
  Zap,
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
  { label: "Notes", value: "128", delta: "+12%", icon: ClipboardList, color: "text-violet-300" },
  { label: "Tasks", value: "18", delta: "-5%", icon: ClipboardList, color: "text-rose-300" },
  { label: "AI Summaries", value: "43", delta: "+21%", icon: Zap, color: "text-emerald-300" },
];

const recentNotes = [
  { title: "Machine Learning Basics", time: "Updated 2h ago", color: "border-blue-300/40 bg-blue-400/15 text-blue-200" },
  { title: "Neural Networks Guide", time: "Updated 5h ago", color: "border-pink-300/40 bg-pink-400/15 text-pink-200" },
  { title: "Data Structures Notes", time: "Updated 1d ago", color: "border-lime-300/40 bg-lime-400/15 text-lime-200" },
];

const features = [
  { title: "AI Summaries", copy: "Instant, smart summaries", icon: Sparkles, bg: "from-violet-600/45 to-violet-400/10" },
  { title: "Semantic Search", copy: "Find by meaning, not just keywords", icon: Search, bg: "from-blue-600/45 to-cyan-300/10" },
  { title: "Task Management", copy: "Plan, track, and stay productive", icon: Check, bg: "from-emerald-500/40 to-cyan-300/10" },
  { title: "Smart Collections", copy: "Organize everything beautifully", icon: Folder, bg: "from-fuchsia-500/40 to-orange-300/10" },
  { title: "Secure & Private", copy: "Your data, always protected", icon: Shield, bg: "from-pink-500/40 to-violet-300/10" },
];

function LogoMark() {
  return (
    <span className="relative block h-9 w-10">
      <span className="absolute left-0 top-1 h-8 w-[3px] rounded-full bg-gradient-to-b from-cyan-300 to-violet-500 shadow-[0_0_18px_rgba(167,139,250,0.8)] [transform:rotate(28deg)]" />
      <span className="absolute left-[14px] top-1 h-8 w-[3px] rounded-full bg-gradient-to-b from-fuchsia-300 to-violet-500 shadow-[0_0_18px_rgba(139,92,246,0.75)] [transform:rotate(-28deg)]" />
      <span className="absolute left-[28px] top-1 h-8 w-[3px] rounded-full bg-gradient-to-b from-cyan-300 to-indigo-500 shadow-[0_0_18px_rgba(34,211,238,0.45)] [transform:rotate(28deg)]" />
      <span className="absolute left-[8px] top-[17px] h-[3px] w-6 rounded-full bg-gradient-to-r from-violet-300 to-cyan-300 shadow-[0_0_14px_rgba(167,139,250,0.6)] [transform:rotate(28deg)]" />
    </span>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050713] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(139,92,246,0.24),transparent_17%),radial-gradient(circle_at_82%_39%,rgba(167,139,250,0.16),transparent_24%),linear-gradient(180deg,#02040c_0%,#080617_48%,#04040d_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_66%_20%,rgba(255,255,255,0.34)_0_1px,transparent_2px),radial-gradient(circle_at_75%_9%,rgba(167,139,250,0.4)_0_1px,transparent_2px),radial-gradient(circle_at_47%_31%,rgba(255,255,255,0.5)_0_1px,transparent_2px)]" />
      <div className="absolute left-[20%] top-[8%] h-[420px] w-[620px] rounded-full border border-violet-500/10 [transform:rotate(28deg)]" />
      <div className="absolute bottom-0 left-0 right-0 h-[32%] bg-[linear-gradient(155deg,transparent_0_18%,rgba(81,63,170,0.24)_19%,transparent_20%_32%,rgba(167,139,250,0.18)_33%,transparent_34%),linear-gradient(180deg,transparent,#03040c_76%)] [clip-path:polygon(0_77%,8%_65%,16%_76%,27%_55%,39%_71%,49%_48%,60%_73%,71%_53%,83%_68%,100%_35%,100%_100%,0_100%)]" />
      <div className="absolute bottom-24 left-0 right-0 h-28 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.34),transparent_68%)] blur-2xl" />

      <motion.div
        aria-hidden
        animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[45%] top-[16.5%] h-44 w-44 rounded-full bg-[radial-gradient(circle_at_32%_28%,#ddd6fe_0%,#8b5cf6_34%,#2e1065_58%,#080617_78%)] shadow-[0_0_88px_rgba(139,92,246,0.52)]"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[43.5%] top-[39%] h-11 w-11 rounded-full border border-violet-300/35 bg-violet-500/16 shadow-[0_0_38px_rgba(139,92,246,0.4)]"
      />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1536px] flex-col px-[36px] py-[28px]">
        <header className="flex h-[54px] items-center justify-between">
          <div className="flex items-center gap-7">
            <Link href="/" className="flex items-center gap-4">
              <LogoMark />
              <span className="text-[24px] font-semibold tracking-[-0.03em]">Neurovault_OS</span>
            </Link>
            <span className="flex h-11 items-center gap-2 rounded-full border border-violet-400/55 bg-violet-500/10 px-4 text-sm font-medium text-violet-200 shadow-[0_0_28px_rgba(139,92,246,0.22)]">
              <Sparkles size={15} />
              AI-Powered
            </span>
          </div>

          <nav className="hidden items-center gap-[54px] text-[16px] text-white/72 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link
              href="/signin"
              className="hidden h-[54px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-5 text-white/86 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition hover:bg-white/[0.06] sm:flex"
              aria-label="Sign in"
            >
              <SunMedium size={18} />
              <span className="text-xl leading-none">+</span>
            </Link>
            <Link
              href="/signup"
              className="flex h-[54px] items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-700 via-violet-500 to-fuchsia-500 px-8 text-[16px] font-semibold shadow-[0_18px_54px_rgba(139,92,246,0.42)] transition hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>
          </div>
        </header>

        <div className="relative grid flex-1 grid-cols-1 gap-8 lg:grid-cols-[44%_56%]">
          <div className="relative z-20 pt-[86px]">
            <div className="mb-8 inline-flex h-11 items-center gap-2 rounded-full border border-violet-400/50 bg-violet-500/10 px-5 text-[16px] text-white shadow-[0_0_28px_rgba(139,92,246,0.18)]">
              <Sparkles size={16} className="text-violet-200" />
              Your AI-native Student OS
            </div>

            <h1 className="max-w-[610px] text-[64px] font-black leading-[1.14] tracking-[-0.055em] text-white drop-shadow-[0_10px_26px_rgba(0,0,0,0.38)] xl:text-[70px]">
              Study Smarter.
              <br />
              Organize Better.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-indigo-400 bg-clip-text text-transparent">
                Achieve More.
              </span>
            </h1>

            <p className="mt-6 max-w-[590px] text-[20px] leading-[1.65] text-white/58">
              Neurovault_OS combines the power of AI with intelligent organization to help you capture knowledge,
              manage tasks, and stay focused.
            </p>

            <div className="mt-9 flex gap-5">
              <Link
                href="/signup"
                className="flex h-[62px] items-center gap-4 rounded-3xl bg-gradient-to-r from-violet-700 via-violet-500 to-fuchsia-500 px-10 text-[17px] font-semibold shadow-[0_22px_62px_rgba(139,92,246,0.38)] transition hover:-translate-y-1"
              >
                Enter Your Workspace
                <ArrowRight size={22} />
              </Link>
              <Link
                href="/signin"
                className="flex h-[62px] items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.025] px-8 text-[17px] font-medium text-white/86 backdrop-blur-xl transition hover:bg-white/[0.06]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#050713]">
                  <Play size={13} fill="currentColor" />
                </span>
                Watch Demo
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 42, rotate: -1 }}
            animate={{ opacity: 1, x: 0, rotate: -4.5 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative right-[-78px] top-[98px] hidden h-[500px] w-[720px] origin-right rounded-[28px] border border-violet-300/38 bg-[#080a17]/90 shadow-[0_44px_130px_rgba(0,0,0,0.58),0_0_92px_rgba(139,92,246,0.34)] backdrop-blur-2xl lg:block xl:right-[-104px] xl:h-[530px] xl:w-[760px]"
          >
            <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_75%_80%,rgba(139,92,246,0.30),transparent_29%),radial-gradient(circle_at_43%_18%,rgba(34,211,238,0.10),transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_35%)]" />
            <div className="absolute inset-0 rounded-[28px] border border-white/5" />

            <aside className="absolute left-0 top-0 h-full w-[136px] rounded-l-[28px] border-r border-white/10 bg-black/22 px-6 py-7 xl:w-[142px]">
              <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-500/16 text-violet-200 [&>span]:scale-75">
                <LogoMark />
              </div>
              <div className="space-y-[13px]">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex h-8 items-center gap-2 rounded-lg px-3 text-[10px] ${
                        item.active ? "bg-violet-600/35 text-white" : "text-white/58"
                      }`}
                    >
                      <Icon size={13} />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </aside>

            <div className="relative ml-[136px] p-7 xl:ml-[142px] xl:p-8">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-[22px] font-semibold italic">Dashboard</h2>
                <div className="flex gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03]">
                    <RefreshCw size={15} />
                  </span>
                  <span className="h-9 w-9 rounded-xl border border-white/12 bg-white/[0.03]" />
                </div>
              </div>

              <div className="grid grid-cols-[1.35fr_0.7fr_0.7fr_0.86fr] gap-3 xl:gap-4">
                <div className="h-[106px] rounded-2xl border border-violet-300/25 bg-violet-600/16 p-5 xl:h-[116px]">
                  <div className="flex justify-between text-[12px] text-white/68">
                    <span>Welcome back,</span>
                    <ArrowRight size={15} className="-rotate-45" />
                  </div>
                  <p className="mt-3 text-[20px] font-semibold">Alex</p>
                  <p className="mt-3 text-[11px] text-white/52">Ready to continue your journey?</p>
                </div>

                {statCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div key={card.label} className="h-[106px] rounded-2xl border border-white/10 bg-white/[0.035] p-4 xl:h-[116px]">
                      <div className="flex items-center justify-between text-[12px] text-white/62">
                        <span>{card.label}</span>
                        <ArrowRight size={12} />
                      </div>
                      <p className="mt-2 text-[26px] font-semibold xl:mt-3 xl:text-[28px]">{card.value}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`text-[11px] ${card.color}`}>{card.delta}</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 text-violet-200">
                          <Icon size={14} />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-[1fr_1.05fr] gap-4 xl:mt-6 xl:gap-5">
                <div className="h-[205px] rounded-2xl border border-white/10 bg-white/[0.035] p-5 xl:h-[220px]">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-[15px] font-medium">Recent Notes</h3>
                    <ArrowRight size={15} />
                  </div>
                  <div className="space-y-4">
                    {recentNotes.map((note) => (
                      <div key={note.title} className="flex items-center gap-3">
                        <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${note.color}`}>
                          <Folder size={15} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12px] font-medium">{note.title}</span>
                          <span className="block text-[10px] text-white/38">{note.time}</span>
                        </span>
                        <ArrowRight size={13} className="text-white/38" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative h-[205px] overflow-hidden rounded-2xl border border-violet-300/25 bg-violet-600/14 p-5 xl:h-[220px]">
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <h3 className="text-[15px] font-medium">AI Assistant</h3>
                      <p className="mt-4 text-[12px] text-white/52">How can I help you today?</p>
                    </div>
                    <ArrowRight size={15} />
                  </div>
                  <div className="absolute bottom-3 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#ddd6fe_0%,#8b5cf6_38%,transparent_68%)] blur-sm" />
                  <div className="absolute bottom-9 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border border-violet-200/30 bg-violet-500/18 text-violet-100 shadow-[0_0_56px_rgba(139,92,246,0.62)]">
                    <Bot size={48} />
                  </div>
                  <span className="absolute bottom-6 right-6 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/20">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <section id="features" className="relative z-30 mb-8 mt-8 rounded-[24px] border border-white/10 bg-white/[0.035] px-8 py-6 shadow-[0_24px_94px_rgba(0,0,0,0.42)] backdrop-blur-2xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex min-h-[80px] gap-5 border-white/10 md:border-r md:pr-6 last:md:border-r-0">
                  <span className={`flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${feature.bg} text-white shadow-[0_0_36px_rgba(139,92,246,0.28)] xl:h-[68px] xl:w-[68px]`}>
                    <Icon size={29} />
                  </span>
                  <span>
                    <strong className="block text-[17px] font-semibold">{feature.title}</strong>
                    <span className="mt-2 block text-[15px] leading-6 text-white/56 xl:text-[16px]">{feature.copy}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <div className="relative z-30 flex items-center justify-center gap-6 pb-8 text-[16px] text-white/42">
          <span>Trusted by students who want to be 1% better every day.</span>
          <span className="h-7 w-px bg-white/12" />
          <div className="flex -space-x-3">
            {["A", "N", "S", "R"].map((avatar, index) => (
              <span
                key={avatar}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050713] bg-gradient-to-br from-violet-200 to-cyan-200 text-xs font-bold text-[#050713]"
                style={{ zIndex: 10 - index }}
              >
                {avatar}
              </span>
            ))}
          </div>
          <strong className="bg-gradient-to-r from-fuchsia-300 to-violet-300 bg-clip-text text-[22px] text-transparent">2K+</strong>
          <span>students and counting</span>
        </div>
      </section>
    </main>
  );
}
