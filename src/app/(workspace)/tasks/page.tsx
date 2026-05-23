"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  Edit3,
  Flag,
  ListChecks,
  Plus,
  Search,
  SlidersHorizontal,
  Target,
  Trash2,
  X,
} from "lucide-react";

import type { Task, TaskPriority, TaskStatus } from "@/lib/tasks";
import { useTasksStore } from "@/stores/use-tasks-store";

type TaskFilter = "all" | "open" | "done";
type ScheduleGroup = "overdue" | "today" | "upcoming" | "later" | "completed";

const priorityStyles: Record<TaskPriority, string> = {
  high: "border-red-400/20 bg-red-400/10 text-red-200",
  medium: "border-amber-400/20 bg-amber-400/10 text-amber-200",
  low: "border-[#AF77D5]/18 bg-[#532D84]/16 text-[#AF77D5]",
};

function toDateInputValue(due: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : "";
}

function formatDueLabel(due: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    return due;
  }

  return new Date(`${due}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function parseDueDate(due: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    const date = new Date(`${due}T00:00:00`);

    return Number.isNaN(date.getTime()) ? null : date;
  }

  const normalizedDue = due.trim().toLowerCase();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (normalizedDue === "today") {
    return today;
  }

  if (normalizedDue === "tomorrow") {
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    return tomorrow;
  }

  return null;
}

function getScheduleGroup(task: Task): ScheduleGroup {
  if (task.status === "done") {
    return "completed";
  }

  const dueDate = parseDueDate(task.due);

  if (!dueDate) {
    return task.due.trim().toLowerCase() === "today" ? "today" : "later";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (dueDate.getTime() < today.getTime()) {
    return "overdue";
  }

  if (dueDate.getTime() === today.getTime()) {
    return "today";
  }

  return "upcoming";
}

function sortTasksByUrgency(left: Task, right: Task) {
  const priorityRank: Record<TaskPriority, number> = {
    high: 0,
    medium: 1,
    low: 2,
  };
  const leftDue = parseDueDate(left.due)?.getTime() ?? Number.MAX_SAFE_INTEGER;
  const rightDue = parseDueDate(right.due)?.getTime() ?? Number.MAX_SAFE_INTEGER;

  if (left.status !== right.status) {
    return left.status === "done" ? 1 : -1;
  }

  if (leftDue !== rightDue) {
    return leftDue - rightDue;
  }

  return priorityRank[left.priority] - priorityRank[right.priority];
}

export default function TasksPage() {
  const tasks = useTasksStore((state) => state.tasks);
  const loadTasks = useTasksStore((state) => state.loadTasks);
  const addTask = useTasksStore((state) => state.addTask);
  const updateTask = useTasksStore((state) => state.updateTask);
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);
  const clearCompletedTasks = useTasksStore((state) => state.clearCompletedTasks);
  const syncMode = useTasksStore((state) => state.syncMode);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | TaskPriority>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogMode, setDialogMode] = useState<"create" | "edit" | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [context, setContext] = useState("General");
  const [due, setDue] = useState("Today");
  const [dateDue, setDateDue] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [status, setStatus] = useState<TaskStatus>("todo");

  const openTasks = tasks.filter((task) => task.status !== "done");
  const todayTasks = tasks.filter((task) => task.due.toLowerCase() === "today");
  const highPriorityTasks = tasks.filter((task) => task.priority === "high" && task.status !== "done");
  const overdueTasks = tasks.filter((task) => getScheduleGroup(task) === "overdue");
  const completedTasks = tasks.filter((task) => task.status === "done");

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);

  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const statusMatches =
          filter === "all" ||
          (filter === "open" && task.status !== "done") ||
          (filter === "done" && task.status === "done");
        const priorityMatches =
          priorityFilter === "all" || task.priority === priorityFilter;
        const searchable = `${task.title} ${task.context} ${task.due} ${task.priority}`.toLowerCase();
        const searchMatches = searchable.includes(searchQuery.trim().toLowerCase());

        return statusMatches && priorityMatches && searchMatches;
      }).sort(sortTasksByUrgency),
    [filter, priorityFilter, searchQuery, tasks],
  );

  const scheduleGroups = useMemo(
    () =>
      ([
        { id: "overdue", label: "Overdue", detail: "Needs recovery" },
        { id: "today", label: "Today", detail: "Main focus" },
        { id: "upcoming", label: "Upcoming", detail: "Scheduled next" },
        { id: "later", label: "Later", detail: "Backlog" },
        { id: "completed", label: "Completed", detail: "Finished work" },
      ] satisfies { id: ScheduleGroup; label: string; detail: string }[])
        .map((group) => ({
          ...group,
          tasks: filteredTasks.filter((task) => getScheduleGroup(task) === group.id),
        }))
        .filter((group) => group.tasks.length > 0),
    [filteredTasks],
  );

  const lanes = [
    {
      label: "Today",
      value: String(todayTasks.length),
      detail: "Focus tasks queued",
    },
    {
      label: "Overdue",
      value: String(overdueTasks.length),
      detail: "Past due and open",
    },
    {
      label: "High Priority",
      value: String(highPriorityTasks.length),
      detail: "Needs sharp attention",
    },
    {
      label: "Open",
      value: String(openTasks.length),
      detail: "Still in motion",
    },
  ];

  const resetForm = () => {
    setTitle("");
    setContext("General");
    setDue("Today");
    setDateDue("");
    setPriority("medium");
    setStatus("todo");
    setEditingTask(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setDialogMode("create");
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setContext(task.context);
    setDue(task.due);
    setDateDue(toDateInputValue(task.due));
    setPriority(task.priority);
    setStatus(task.status);
    setDialogMode("edit");
  };

  const closeDialog = () => {
    setDialogMode(null);
    resetForm();
  };

  const submitTask = async () => {
    const finalDue = dateDue || due.trim() || "Later";

    if (dialogMode === "edit" && editingTask) {
      await updateTask(editingTask.id, {
        title,
        context,
        due: finalDue,
        priority,
        status,
      });
    } else {
      await addTask({
        title,
        context,
        due: finalDue,
        priority,
        status,
      });
    }

    closeDialog();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    await deleteTask(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
        <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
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
              onClick={openCreateDialog}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              <Plus size={17} />
              New Task
            </button>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {lanes.map((lane) => (
            <div
              key={lane.label}
              className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7"
            >
              <p className="text-sm text-white/45">{lane.label}</p>
              <p className="mt-5 text-4xl font-bold tracking-tight text-white">{lane.value}</p>
              <p className="mt-3 text-sm text-white/40">{lane.detail}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm text-white/45">Current queue</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Study Tasks</h2>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <label className="relative block min-w-0 lg:w-72">
                <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search tasks..."
                  className="h-10 w-full rounded-2xl border border-white/10 bg-[#120632]/44 pl-10 pr-4 text-xs font-medium text-white outline-none placeholder:text-white/30"
                  aria-label="Search tasks"
                />
              </label>

              <div className="flex flex-wrap gap-3">
              {(["all", "open", "done"] as TaskFilter[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`h-10 rounded-2xl border px-4 text-xs font-medium capitalize transition ${
                    filter === item
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                      : "border-white/10 bg-[#120632]/44 text-white/55 hover:bg-[#532D84]/22 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}

              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value as "all" | TaskPriority)}
                className="h-10 rounded-2xl border border-white/10 bg-[#120632] px-4 text-xs font-medium text-white/70 outline-none"
                aria-label="Filter by priority"
              >
                <option value="all">All priority</option>
                <option value="high">High priority</option>
                <option value="medium">Medium priority</option>
                <option value="low">Low priority</option>
              </select>

                <button
                  onClick={() => void clearCompletedTasks()}
                  disabled={completedTasks.length === 0}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-xs font-medium text-white/60 transition hover:bg-[#532D84]/22 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ListChecks size={15} />
                  Clear done
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {scheduleGroups.length > 0 ? (
              scheduleGroups.map((group) => (
                <div key={group.id} className="space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-medium text-white">
                        <CalendarDays size={16} className="text-emerald-200" />
                        {group.label}
                      </div>
                      <p className="mt-1 text-xs text-white/35">
                        {group.detail} - {group.tasks.length} task{group.tasks.length === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {group.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex w-full flex-col gap-5 rounded-2xl border border-white/10 bg-[#120632]/48 p-4 transition hover:border-emerald-400/20 hover:bg-[#532D84]/16 sm:p-5 md:flex-row md:items-start md:justify-between"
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
                          <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${priorityStyles[task.priority]}`}>
                            <Flag size={13} />
                            {task.priority}
                          </span>

                          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                            <Clock3 size={13} />
                            {formatDueLabel(task.due)}
                          </span>

                          <button
                            onClick={() => openEditDialog(task)}
                            className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-[#120632]/44 px-3 text-xs text-white/60 transition hover:bg-[#532D84]/22 hover:text-white"
                          >
                            <Edit3 size={14} />
                            Edit
                          </button>

                          <button
                            onClick={() => setDeleteTarget(task)}
                            className="inline-flex h-9 items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-3 text-xs text-red-200 transition hover:bg-red-400/15 hover:text-red-100"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center">
                <SlidersHorizontal size={22} className="mx-auto text-white/35" />
                <p className="mt-4 text-sm font-medium text-white">No tasks match this view</p>
                <p className="mt-2 text-sm text-white/40">Adjust filters or create a task to start building momentum.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {dialogMode && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#02000A]/72 px-4 pt-20 backdrop-blur-md"
          onClick={closeDialog}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#120632] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white/45">
                  {dialogMode === "edit" ? "Edit task" : "Create task"}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  {dialogMode === "edit" ? "Update Study Action" : "New Study Action"}
                </h2>
              </div>

              <button
                onClick={closeDialog}
                className="rounded-2xl border border-white/10 bg-[#120632]/44 p-2 text-white/60 transition hover:bg-[#532D84]/22 hover:text-white"
                aria-label="Close task dialog"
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
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Context</span>
                <input
                  value={context}
                  onChange={(event) => setContext(event.target.value)}
                  placeholder="Computer Science"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm text-white/50">Due label</span>
                  <input
                    value={due}
                    onChange={(event) => setDue(event.target.value)}
                    placeholder="Today"
                    className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none placeholder:text-white/30"
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-white/50">Due date</span>
                  <input
                    type="date"
                    value={dateDue}
                    onChange={(event) => setDateDue(event.target.value)}
                    className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm text-white/50">Priority</span>
                  <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value as TaskPriority)}
                    className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632] px-4 text-sm text-white outline-none"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-sm text-white/50">Status</span>
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as TaskStatus)}
                    className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632] px-4 text-sm text-white outline-none"
                  >
                    <option value="todo">Todo</option>
                    <option value="done">Done</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={closeDialog}
                className="h-12 rounded-2xl border border-white/10 bg-[#120632]/44 px-5 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={() => void submitTask()}
                disabled={!title.trim()}
                className="h-12 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {dialogMode === "edit" ? "Save Task" : "Create Task"}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#02000A]/72 px-4 pt-24 backdrop-blur-md"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#120632] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold text-white">Delete task?</h2>
            <p className="mt-3 text-sm leading-6 text-white/45">
              This will remove &quot;{deleteTarget.title}&quot; from your task queue.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setDeleteTarget(null)}
                className="h-12 rounded-2xl border border-white/10 bg-[#120632]/44 px-5 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={() => void confirmDelete()}
                className="h-12 rounded-2xl bg-red-300 px-5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
