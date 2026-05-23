"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import AmbientBackground from "@/components/ambient-background";
import { useCommand } from "@/components/Commandprovider";

import {
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  NotebookPen,
  Search,
  Sparkles,
} from "lucide-react";
import { signOut } from "next-auth/react";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "Notes",
    icon: NotebookPen,
    href: "/notes",
  },
  {
    label: "Tasks",
    icon: CheckSquare,
    href: "/tasks",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    href: "/assistant",
  },
  {
    label: "Collections",
    icon: FolderKanban,
    href: "/collections",
  },
];

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Command Center",
    subtitle: "Your live study operating system.",
  },
  "/notes": {
    title: "Knowledge Vault",
    subtitle: "Capture, organize, and transform notes.",
  },
  "/tasks": {
    title: "Execution Queue",
    subtitle: "Plan, prioritize, and move with intent.",
  },
  "/assistant": {
    title: "AI Assistant",
    subtitle: "Ask, retrieve, summarize, and create.",
  },
  "/collections": {
    title: "Collections",
    subtitle: "Group your learning areas into systems.",
  },
};

interface AppShellProps {
  children: React.ReactNode;
}

function getPageCopy(pathname: string) {
  const match = Object.entries(pageTitles).find(([href]) => pathname.startsWith(href));

  return match?.[1] ?? pageTitles["/dashboard"];
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const command = useCommand();
  const pageCopy = getPageCopy(pathname);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#120632] text-white">
      <AmbientBackground />

      <div className="relative z-10 flex min-h-screen">
        <aside className="premium-perspective hidden w-72 shrink-0 flex-col border-r border-white/10 bg-[#02000A]/52 p-6 backdrop-blur-2xl md:flex">
          <Link href="/dashboard" className="premium-surface group block overflow-hidden rounded-3xl border border-white/10 bg-[#120632]/50 p-5 transition hover:-translate-y-0.5 hover:bg-[#532D84]/18">
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200 shadow-[0_0_34px_rgba(83,45,132,0.28)] transition group-hover:scale-105">
                <Sparkles size={20} />
              </div>

              <div className="min-w-0">
                <h1 className="truncate text-xl font-bold tracking-tight">NeuroVault_OS</h1>
                <p className="mt-1 text-xs text-white/40">AI-native study OS</p>
              </div>
            </div>
          </Link>

          <nav className="mt-8 space-y-2" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link
                    href={item.href}
                    className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-white/[0.09] text-white shadow-[0_0_34px_rgba(126,78,172,0.18)]"
                        : "text-white/60 hover:bg-[#532D84]/18 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-glow"
                        className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_18%_50%,rgba(226,168,254,0.28),transparent_42%)]"
                        transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
                      />
                    )}
                    <Icon size={18} className="relative z-10 transition-transform duration-300 group-hover:scale-110" />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <motion.div
            whileHover={{ rotateX: 2, rotateY: -4, y: -3 }}
            transition={{ duration: 0.25 }}
            className="premium-surface mt-auto overflow-hidden rounded-3xl border border-violet-400/20 bg-violet-400/10 p-5 backdrop-blur-xl shadow-[0_0_50px_rgba(126,78,172,0.12)]"
          >
            <div className="relative z-10 flex items-center gap-2">
              <Sparkles size={16} className="text-violet-200" />
              <p className="text-sm font-medium">NeuroVault AI</p>
            </div>

            <p className="relative z-10 mt-3 text-xs leading-relaxed text-white/55">
              Local-first intelligence for your notes, tasks, and study flow.
            </p>

            <Link
              href="/assistant"
              className="relative z-10 mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-4 py-3 text-sm font-medium text-white shadow-[0_14px_40px_rgba(255,255,255,0.12)] transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              Open Assistant
            </Link>
          </motion.div>
        </aside>

        <section className="relative min-w-0 flex-1 overflow-y-auto bg-[#532D84]/10 px-5 py-5 pb-28 backdrop-blur-sm sm:px-6 md:px-8 md:py-8">
          <header className="sticky top-0 z-30 -mx-5 border-b border-white/0 bg-[#02000A]/62 px-5 pb-4 pt-1 backdrop-blur-2xl sm:-mx-6 sm:px-6 md:-mx-8 md:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-violet-200/70">
                  NeuroVault Workspace
                </p>
                <h2 className="mt-2 truncate text-3xl font-semibold tracking-tight">
                  {pageCopy.title}
                </h2>
                <p className="mt-1 text-sm text-white/50">
                  {pageCopy.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => command?.setOpen(true)}
                  className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-[#532D84]/16 px-4 text-sm text-white/70 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:bg-[#120632]/60 hover:text-white"
                >
                  <Search size={16} />
                  Quick Search
                </motion.button>

                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => signOut({ callbackUrl: "/signin" })}
                  className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-[#532D84]/16 px-4 text-sm text-white/70 shadow-[0_12px_36px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:bg-[#120632]/60 hover:text-white"
                >
                  <LogOut size={16} />
                  Sign out
                </motion.button>
              </div>
            </div>
          </header>

          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 md:mt-10"
          >
            {children}
          </motion.div>
        </section>
      </div>

      <nav className="fixed inset-x-4 bottom-4 z-40 rounded-3xl border border-white/10 bg-[#02000A]/86 p-2 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:hidden">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-3 text-[11px] transition ${
                  isActive
                    ? "bg-white/[0.08] text-white"
                    : "text-white/45 hover:bg-[#532D84]/16 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="max-w-full truncate">{item.label.replace("AI ", "")}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </main>
  );
}
