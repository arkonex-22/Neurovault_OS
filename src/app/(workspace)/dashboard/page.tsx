"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Brain,
  CheckCircle2,
  Clock3,
  FolderKanban,
  Gauge,
  NotebookPen,
  Sparkles,
  Target,
} from "lucide-react";

import DashboardCard from "@/components/ui/dashboard-card";
import FadeIn from "@/components/fade-in";
import { useNotesStore } from "@/stores/use-notes-store";
import { useTasksStore } from "@/stores/use-tasks-store";

const quickActions = [
  {
    label: "Open Notes",
    href: "/notes",
    icon: NotebookPen,
  },
  {
    label: "Review Tasks",
    href: "/tasks",
    icon: CheckCircle2,
  },
  {
    label: "Ask Assistant",
    href: "/assistant",
    icon: Sparkles,
  },
  {
    label: "Browse Collections",
    href: "/collections",
    icon: FolderKanban,
  },
];

export default function DashboardPage() {
  const notes = useNotesStore((state) => state.notes);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const tasks = useTasksStore((state) => state.tasks);
  const loadTasks = useTasksStore((state) => state.loadTasks);
  const recentNotes = notes.slice(0, 3);
  const collections = Array.from(new Set(notes.map((note) => note.category)));
  const openTasks = tasks.filter((task) => task.status !== "done");
  const doneTasks = tasks.filter((task) => task.status === "done");
  const highPriorityTasks = tasks.filter((task) => task.priority === "high" && task.status !== "done");
  const focusItems = openTasks.slice(0, 3);
  const completionRate = tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  useEffect(() => {
    void loadNotes();
    void loadTasks();
  }, [loadNotes, loadTasks]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
      <FadeIn>
        <section className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="premium-surface overflow-hidden rounded-3xl border border-white/10 bg-[#120632]/50 p-6 backdrop-blur-2xl sm:p-8 lg:p-10">
            <div className="relative z-10 flex w-fit items-center gap-2 rounded-full border border-[#AF77D5]/18 bg-[#532D84]/16 px-3 py-1 text-xs font-medium text-[#AF77D5]">
              <Brain size={14} />
              Cognitive command center
            </div>

            <h1 className="relative z-10 mt-7 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              Your study system is online.
            </h1>

            <p className="relative z-10 mt-5 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
              Capture notes, track study momentum, and let the assistant surface the next useful move from your workspace.
            </p>

            <div className="relative z-10 mt-9 flex flex-wrap gap-4">
              <Link
                href="/notes"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
              >
                Continue notes
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/assistant"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#120632]/44 px-5 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:bg-[#532D84]/22 hover:text-white"
              >
                Ask AI
                <Sparkles size={16} />
              </Link>
            </div>

            <div className="relative z-10 mt-9 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4">
                <p className="text-xs text-white/40">Completion</p>
                <p className="mt-2 text-2xl font-semibold text-white">{completionRate}%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4">
                <p className="text-xs text-white/40">Priority</p>
                <p className="mt-2 text-2xl font-semibold text-white">{highPriorityTasks.length}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4">
                <p className="text-xs text-white/40">Collections</p>
                <p className="mt-2 text-2xl font-semibold text-white">{collections.length}</p>
              </div>
            </div>
          </div>

          <div className="premium-surface overflow-hidden rounded-3xl border border-white/10 bg-[#120632]/58 p-6 backdrop-blur-2xl sm:p-7">
            <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/45">Today&apos;s focus</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">Study Queue</h2>
              </div>

              <Target className="text-[#AF77D5]" size={24} />
            </div>

            <div className="mt-7 space-y-4">
              {focusItems.length > 0 ? (
                focusItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-[#120632]/44 p-4 transition hover:border-[#AF77D5]/18 hover:bg-[#532D84]/16 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="mt-1 text-xs text-white/40">{item.context}</p>
                      </div>

                      <span className="rounded-full bg-[#532D84]/16 px-3 py-1 text-xs text-[#AF77D5]">
                        {item.due}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 p-6 text-sm text-white/45">
                  All clear. Add a task to build your next focus queue.
                </div>
              )}
            </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <FadeIn delay={0.05}>
          <DashboardCard
            title="Knowledge Nodes"
            value={String(notes.length)}
            description="Notes currently indexed"
            icon={<BookOpenText size={18} className="text-[#AF77D5]" />}
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <DashboardCard
            title="Open Tasks"
            value={String(openTasks.length)}
            description="Study actions in motion"
            icon={<CheckCircle2 size={18} className="text-emerald-300" />}
          />
        </FadeIn>

        <FadeIn delay={0.15}>
          <DashboardCard
            title="Collections"
            value={String(collections.length)}
            description="Study areas organized"
            icon={<Clock3 size={18} className="text-amber-300" />}
          />
        </FadeIn>

        <FadeIn delay={0.2}>
          <DashboardCard
            title="Momentum"
            value={`${completionRate}%`}
            description="Task completion rate"
            icon={<Gauge size={18} className="text-violet-300" />}
          />
        </FadeIn>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn delay={0.2}>
          <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/45">Shortcuts</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">Quick Actions</h2>
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm text-white/70 transition-all duration-300 hover:border-[#AF77D5]/18 hover:bg-[#532D84]/16 hover:text-white sm:p-5"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className="text-[#AF77D5]" />
                      {action.label}
                    </span>
                    <ArrowRight size={15} className="opacity-0 transition group-hover:opacity-100" />
                  </Link>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white/45">Recently touched</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">Notes</h2>
              </div>

              <Link href="/notes" className="text-sm text-[#AF77D5] hover:text-white">
                View all
              </Link>
            </div>

            <div className="mt-7 space-y-4">
              {recentNotes.map((note) => (
                <Link
                  key={note.id}
                  href={`/notes/${note.id}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#120632]/48 p-4 transition-all duration-300 hover:border-[#AF77D5]/18 hover:bg-[#532D84]/16 sm:p-5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">{note.title}</p>
                    <p className="mt-1 text-xs text-white/40">Updated {note.updated}</p>
                  </div>

                  <ArrowRight size={16} className="shrink-0 text-white/35" />
                </Link>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
