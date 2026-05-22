"use client";

import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, Circle, Clock3, Plus, Target, Trash2, X } from "lucide-react";

import { useTasksStore } from "@/stores/use-tasks-store";

export default function TasksPage() {
  const tasks = useTasksStore((state) => state.tasks);
  const loadTasks = useTasksStore((state) => state.loadTasks);
  const addTask = useTasksStore((state) => state.addTask);
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);
  const syncMode = useTasksStore((state) => state.syncMode);
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [context, setContext] = useState("General");
  const [due, setDue] = useState("Today");

  const completedTasks = tasks.filter((task) => task.status === "done");
  const openTasks = tasks.filter((task) => task.status !== "done");
  const todayTasks = tasks.filter((task) => task.due.toLowerCase() === "today");

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  const lanes = [
    {
      label: "Today",
      value: String(todayTasks.length),
      detail: "Focus tasks queued",
    },
    {
      label: "Completed",
      value: String(completedTasks.length),
      detail: "Finished tasks",
    },
    {
      label: "Open",
      value: String(openTasks.length),
      detail: "Still in motion",
    },
  ];

  const createTask = async () => {
    await addTask({
      title,
      context,
      due,
    });
    setTitle("");
    setContext("General");
    setDue("Today");
    setCreateOpen(false);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                <Target size={14} />
                Execution layer
              </div>

              <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-5xl">
                Tasks
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
                Turn notes into focused study actions and keep your momentum visible. Running in {syncMode} mode.
              </p>
            </div>

            <button
              onClick={() => setCreateOpen(true)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white px-5 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              <Plus size={17} />
              New Task
            </button>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {lanes.map((lane) => (
            <div
              key={lane.label}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-7"
            >
              <p className="text-sm text-white/45">{lane.label}</p>
              <p className="mt-5 text-4xl font-bold tracking-tight text-white">{lane.value}</p>
              <p className="mt-3 text-sm text-white/40">{lane.detail}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-white/45">Current queue</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Study Tasks</h2>
            </div>

            <CalendarDays size={22} className="text-emerald-300" />
          </div>

          <div className="mt-7 space-y-4">
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex w-full flex-col gap-5 rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-emerald-400/20 hover:bg-white/[0.04] sm:p-5 md:flex-row md:items-start md:justify-between"
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="flex min-w-0 flex-1 gap-4 text-left"
                  >
                    <span className="shrink-0">
                      {task.status === "done" ? (
                        <CheckCircle2 size={20} className="mt-0.5 text-emerald-300" />
                      ) : (
                        <Circle size={20} className="mt-0.5 text-white/35" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={
                          task.status === "done"
                            ? "font-medium text-white/45 line-through"
                            : "font-medium text-white"
                        }
                      >
                        {task.title}
                      </p>
                      <p className="mt-2 text-sm text-white/40">{task.context}</p>
                    </div>
                  </button>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                      <Clock3 size={13} />
                      {task.due}
                    </span>

                    <button
                      onClick={() => void deleteTask(task.id)}
                      className="inline-flex h-9 items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-3 text-xs text-red-200 transition hover:bg-red-400/15 hover:text-red-100"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
                <p className="text-sm font-medium text-white">No tasks yet</p>
                <p className="mt-2 text-sm text-white/40">Create a task to start building momentum.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#0f0f0f] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white/45">Create task</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">New Study Action</h2>
              </div>

              <button
                onClick={() => setCreateOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 text-white/60 transition hover:bg-white/[0.06] hover:text-white"
                aria-label="Close create task dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-7 space-y-4">
              <label className="block">
                <span className="text-sm text-white/50">Task</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Revise graph algorithms"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Context</span>
                <input
                  value={context}
                  onChange={(event) => setContext(event.target.value)}
                  placeholder="Computer Science"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Due</span>
                <input
                  value={due}
                  onChange={(event) => setDue(event.target.value)}
                  placeholder="Today"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setCreateOpen(false)}
                className="h-12 rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={createTask}
                disabled={!title.trim()}
                className="h-12 rounded-2xl bg-white px-5 text-sm font-medium text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
