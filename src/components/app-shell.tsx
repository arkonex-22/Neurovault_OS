"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">
      <AmbientBackground />

      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden w-72 shrink-0 flex-col border-r border-white/10 bg-black/45 p-6 backdrop-blur-2xl md:flex">
          <Link href="/dashboard" className="block rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.05]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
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
                <Link
                  key={item.label}
                  href={item.href}
                  className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.08] text-white shadow-[0_0_30px_rgba(139,92,246,0.15)]"
                      : "text-white/60 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <Icon size={18} className="transition-transform duration-300 group-hover:scale-110" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-3xl border border-violet-400/20 bg-violet-400/10 p-5 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.12)]">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-violet-200" />
              <p className="text-sm font-medium">NeuroVault AI</p>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Local-first intelligence for your notes, tasks, and study flow.
            </p>

            <Link
              href="/assistant"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              Open Assistant
            </Link>
          </div>
        </aside>

        <section className="relative min-w-0 flex-1 overflow-y-auto bg-black/10 px-5 py-5 pb-28 backdrop-blur-sm sm:px-6 md:px-8 md:py-8">
          <header className="sticky top-0 z-30 -mx-5 border-b border-white/0 bg-[#09090B]/70 px-5 pb-4 pt-1 backdrop-blur-2xl sm:-mx-6 sm:px-6 md:-mx-8 md:px-8">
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
                <button
                  onClick={() => command?.setOpen(true)}
                  className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/70 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  <Search size={16} />
                  Quick Search
                </button>

                <button
                  onClick={() => signOut({ callbackUrl: "/signin" })}
                  className="flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/70 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              </div>
            </div>
          </header>

          <div className="mt-8 md:mt-10">{children}</div>
        </section>
      </div>

      <nav className="fixed inset-x-4 bottom-4 z-40 rounded-3xl border border-white/10 bg-black/80 p-2 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:hidden">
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
                    : "text-white/45 hover:bg-white/[0.05] hover:text-white"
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
