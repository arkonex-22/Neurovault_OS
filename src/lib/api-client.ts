import type { Note } from "@/lib/notes";
import type { Task, TaskPriority, TaskStatus } from "@/lib/tasks";

type ApiNote = Omit<Note, "id" | "updated"> & {
  _id: string;
  updatedAt?: string;
};

type ApiTask = Omit<Task, "id"> & {
  _id: string;
  updatedAt?: string;
};

export type NoteInput = {
  title: string;
  category: string;
  content: string;
  excerpt?: string;
  summary?: string;
  pinned?: boolean;
};

export type TaskInput = {
  title: string;
  context: string;
  due: string;
  status?: TaskStatus;
  priority?: TaskPriority;
};

function formatUpdated(value?: string) {
  if (!value) {
    return "Just now";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function toNote(note: ApiNote): Note {
  return {
    id: note._id,
    title: note.title,
    category: note.category,
    updated: formatUpdated(note.updatedAt),
    pinned: note.pinned,
    excerpt: note.excerpt,
    content: note.content,
    summary: note.summary,
  };
}

function toTask(task: ApiTask): Task {
  return {
    id: task._id,
    title: task.title,
    context: task.context,
    due: task.due,
    status: task.status,
    priority: task.priority ?? "medium",
  };
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const message = typeof body.error === "string" ? body.error : "Request failed";

    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function fetchNotes() {
  const data = await request<{ notes: ApiNote[] }>("/api/notes");

  return data.notes.map(toNote);
}

export async function createNote(input: NoteInput) {
  const data = await request<{ note: ApiNote }>("/api/notes", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return toNote(data.note);
}

export async function updateNote(id: string, input: Partial<NoteInput>) {
  const data = await request<{ note: ApiNote }>(`/api/notes/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });

  return toNote(data.note);
}

export async function summarizeNote(id: string) {
  const data = await request<{ note: ApiNote; mode: "ai" | "ollama" | "local" }>(
    `/api/notes/${id}/summarize`,
    {
      method: "POST",
    },
  );

  return {
    note: toNote(data.note),
    mode: data.mode,
  };
}

export async function deleteNote(id: string) {
  await request<{ ok: true }>(`/api/notes/${id}`, {
    method: "DELETE",
  });
}

export async function fetchTasks() {
  const data = await request<{ tasks: ApiTask[] }>("/api/tasks");

  return data.tasks.map(toTask);
}

export async function createTask(input: TaskInput) {
  const data = await request<{ task: ApiTask }>("/api/tasks", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return toTask(data.task);
}

export async function updateTask(id: string, input: Partial<TaskInput>) {
  const data = await request<{ task: ApiTask }>(`/api/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });

  return toTask(data.task);
}

export async function deleteTask(id: string) {
  await request<{ ok: true }>(`/api/tasks/${id}`, {
    method: "DELETE",
  });
}
