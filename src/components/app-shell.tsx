"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import AmbientBackground from "@/components/ambient-background";
import { useCommand } from "@/components/Commandprovider";

import {
  LayoutDashboard,
  NotebookPen,
  CheckSquare,
  Sparkles,
  FolderKanban,
  Search,
  LogOut,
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

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const command = useCommand();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] text-white">

      {/* Background */}
      <AmbientBackground />

      <div className="relative z-10 flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-black/40 p-6 backdrop-blur-2xl md:flex">

          {/* Logo */}
          <div>

            <h1 className="text-2xl font-bold tracking-tight">
              Neurovault_OS
            </h1>

            <p className="mt-1 text-sm text-white/40">
              AI-native productivity OS
            </p>

          </div>

          {/* Navigation */}
          <div className="mt-10 space-y-2">

            {navItems.map((item) => {
              const Icon = item.icon;

              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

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

                  <div className="transition-transform duration-300 group-hover:scale-110">

                    <Icon size={18} />

                  </div>

                  {item.label}

                </Link>
              );
            })}

          </div>

          {/* AI Card */}
          <div className="mt-auto rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.12)]">

            <div className="flex items-center gap-2">

              <Sparkles
                size={16}
                className="text-violet-400"
              />

              <p className="text-sm font-medium">
                Neurovault AI
              </p>

            </div>

            <p className="mt-3 text-xs leading-relaxed text-white/50">
              Your intelligent workspace assistant.
            </p>

            <Link
              href="/assistant"
              className="mt-5 block w-full rounded-2xl bg-white px-4 py-3 text-center text-sm font-medium text-black transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >

              Open Assistant

            </Link>

          </div>

        </aside>

        {/* Main Content */}
        <section className="relative min-w-0 flex-1 overflow-y-auto bg-black/10 px-5 py-6 pb-28 backdrop-blur-sm sm:px-6 md:px-8 md:py-8">

          {/* Topbar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-3xl font-semibold tracking-tight">
                Neurovault Workspace
              </h2>

              <p className="mt-1 text-sm text-white/50">
                AI-native productivity environment.
              </p>

            </div>

            <button
              onClick={() => command?.setOpen(true)}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/70 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
            >

              <Search size={16} />

              Quick Search

            </button>

            <button
              onClick={() => signOut({ callbackUrl: "/signin" })}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/70 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
            >
              <LogOut size={16} />
              Sign out
            </button>

          </div>

          {/* Page Content */}
          <div className="mt-8 md:mt-10">
            {children}
          </div>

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
