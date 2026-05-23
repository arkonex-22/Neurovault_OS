"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
  type TaskInput,
} from "@/lib/api-client";
import { tasks as seedTasks, type Task } from "@/lib/tasks";

type TasksState = {
  loading: boolean;
  syncMode: "local" | "database";
  syncError: string | null;
  tasks: Task[];
  loadTasks: () => Promise<void>;
  addTask: (input: TaskInput) => Promise<void>;
  updateTask: (id: string, input: Partial<TaskInput>) => Promise<void>;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => Promise<void>;
  clearCompletedTasks: () => Promise<void>;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function createUniqueId(title: string, existingTasks: Task[]) {
  const baseId = slugify(title) || "untitled-task";
  const existingIds = new Set(existingTasks.map((task) => task.id));

  if (!existingIds.has(baseId)) {
    return baseId;
  }

  let index = 2;
  let nextId = `${baseId}-${index}`;

  while (existingIds.has(nextId)) {
    index += 1;
    nextId = `${baseId}-${index}`;
  }

  return nextId;
}

export const useTasksStore = create<TasksState>()(
  persist(
    (set, get) => ({
      loading: false,
      syncMode: "local",
      syncError: null,
      tasks: seedTasks,
      loadTasks: async () => {
        set({ loading: true });

        try {
          const databaseTasks = await fetchTasks();

          set({
            tasks: databaseTasks.length > 0 ? databaseTasks : get().tasks,
            loading: false,
            syncMode: "database",
            syncError: null,
          });
        } catch (error) {
          set({
            loading: false,
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      addTask: async (input) => {
        const title = input.title.trim();

        if (!title) {
          return;
        }

        const task: Task = {
          id: createUniqueId(title, get().tasks),
          title,
          context: input.context.trim() || "General",
          due: input.due.trim() || "Later",
          status: "todo",
          priority: input.priority ?? "medium",
        };

        set((state) => ({
          tasks: [task, ...state.tasks],
        }));

        try {
          const databaseTask = await createTask(input);

          set((state) => ({
            tasks: state.tasks.map((candidate) =>
              candidate.id === task.id ? databaseTask : candidate,
            ),
            syncMode: "database",
            syncError: null,
          }));
        } catch (error) {
          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      updateTask: async (id, input) => {
        const originalTask = get().tasks.find((task) => task.id === id);

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  ...input,
                  title: input.title?.trim() || task.title,
                  context: input.context?.trim() || task.context,
                  due: input.due?.trim() || task.due,
                  priority: input.priority ?? task.priority,
                  status: input.status ?? task.status,
                }
              : task,
          ),
        }));

        try {
          const databaseTask = await updateTask(id, input);

          set((state) => ({
            tasks: state.tasks.map((task) =>
              task.id === id ? databaseTask : task,
            ),
            syncMode: "database",
            syncError: null,
          }));
        } catch (error) {
          if (originalTask && /^[0-9a-fA-F]{24}$/.test(id)) {
            set((state) => ({
              tasks: state.tasks.map((task) =>
                task.id === id ? originalTask : task,
              ),
            }));
          }

          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      toggleTask: (id) => {
        const originalTask = get().tasks.find((task) => task.id === id);
        const nextStatus = originalTask?.status === "done" ? "todo" : "done";

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: task.status === "done" ? "todo" : "done" }
              : task,
          ),
        }));

        if (originalTask) {
          void updateTask(id, {
            status: nextStatus,
          })
            .then((databaseTask) => {
              set((state) => ({
                tasks: state.tasks.map((task) =>
                  task.id === id ? databaseTask : task,
                ),
                syncMode: "database",
                syncError: null,
              }));
            })
            .catch((error) => {
              if (/^[0-9a-fA-F]{24}$/.test(id)) {
                set((state) => ({
                  tasks: state.tasks.map((task) =>
                    task.id === id ? originalTask : task,
                  ),
                }));
              }

              set({
                syncMode: "local",
                syncError: error instanceof Error ? error.message : "Database unavailable",
              });
            });
        }
      },
      deleteTask: async (id) => {
        const originalTasks = get().tasks;

        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));

        try {
          await deleteTask(id);

          set({
            syncMode: "database",
            syncError: null,
          });
        } catch (error) {
          if (/^[0-9a-fA-F]{24}$/.test(id)) {
            set({ tasks: originalTasks });
          }

          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      clearCompletedTasks: async () => {
        const completedTasks = get().tasks.filter((task) => task.status === "done");

        if (completedTasks.length === 0) {
          return;
        }

        const originalTasks = get().tasks;

        set((state) => ({
          tasks: state.tasks.filter((task) => task.status !== "done"),
        }));

        try {
          await Promise.all(
            completedTasks
              .filter((task) => /^[0-9a-fA-F]{24}$/.test(task.id))
              .map((task) => deleteTask(task.id)),
          );

          set({
            syncMode: "database",
            syncError: null,
          });
        } catch (error) {
          set({
            tasks: originalTasks,
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
    }),
    {
      name: "neurovault-tasks",
    },
  ),
);
