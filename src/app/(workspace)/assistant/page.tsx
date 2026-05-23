"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Brain,
  CheckCircle2,
  CornerDownLeft,
  Loader2,
  NotebookPen,
  Plus,
  Sparkles,
  Wand2,
} from "lucide-react";

import { useNotesStore } from "@/stores/use-notes-store";
import { useTasksStore } from "@/stores/use-tasks-store";

type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
  mode?: "ai" | "ollama" | "local";
};

type ApiMessage = {
  _id: string;
  role: "assistant" | "user";
  content: string;
  mode: "ai" | "ollama" | "local";
};

const suggestions = [
  "Summarize my neural networks notes",
  "Create a study plan for DBMS",
  "Find gaps in my operating systems revision",
];
const welcomeMessage: Message = {
  id: "welcome",
  role: "assistant",
  content: "What would you like to study, summarize, or organize today?",
};

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function createWorkspaceAnswer(
  prompt: string,
  notes: ReturnType<typeof useNotesStore.getState>["notes"],
  tasks: ReturnType<typeof useTasksStore.getState>["tasks"],
) {
  const query = normalize(prompt);
  const openTasks = tasks.filter((task) => task.status !== "done");
  const matchingNotes = notes.filter((note) => {
    const searchable = normalize(
      `${note.title} ${note.category} ${note.excerpt} ${note.content} ${note.summary}`,
    );

    return query
      .split(" ")
      .filter(Boolean)
      .some((token) => token.length > 2 && searchable.includes(token));
  });
  const primaryNote = matchingNotes[0] ?? notes.find((note) => note.pinned) ?? notes[0];

  if (!primaryNote) {
    return "I do not see any notes yet. Create a few knowledge nodes first, then I can summarize, compare, and turn them into study actions.";
  }

  if (query.includes("plan") || query.includes("study")) {
    const nextTasks = openTasks.slice(0, 3);
    const taskText =
      nextTasks.length > 0
        ? nextTasks.map((task, index) => `${index + 1}. ${task.title} (${task.due})`).join("\n")
        : "1. Create one task from your most important note.\n2. Review the note summary.\n3. Add a follow-up question.";

    return `Here is a focused study plan:\n\n${taskText}\n\nStart with ${primaryNote.title}. Its current summary is: ${primaryNote.summary}`;
  }

  if (query.includes("gap") || query.includes("weak") || query.includes("missing")) {
    return `Likely gaps for ${primaryNote.title}:\n\n1. Turn the summary into 3 recall questions.\n2. Add one concrete example to the note content.\n3. Link it to an execution task so it does not stay passive.\n\nBest next action: create a task for "${primaryNote.category}" and review it today.`;
  }

  if (query.includes("summarize") || query.includes("summary")) {
    return `${primaryNote.title}: ${primaryNote.summary}\n\nUseful revision angle: focus on ${primaryNote.excerpt}`;
  }

  return `I found ${matchingNotes.length || 1} relevant note${(matchingNotes.length || 1) === 1 ? "" : "s"}. Start with ${primaryNote.title}, then handle ${openTasks.length} open task${openTasks.length === 1 ? "" : "s"} in your queue.`;
}

function createTaskTitleFromMessage(content: string) {
  const lines = content
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
  const actionLine =
    lines.find((line) => /^(create|review|summarize|revise|clean|add|turn|link|start|focus)\b/i.test(line)) ??
    lines.find((line) => line.length > 12) ??
    "Review assistant recommendation";

  return actionLine.length > 86 ? `${actionLine.slice(0, 83)}...` : actionLine;
}

function createNoteTitleFromMessage(content: string) {
  const firstMeaningfulLine =
    content
      .split("\n")
      .map((line) => line.replace(/^\s*(?:[-*#]|\d+[.)])\s*/, "").trim())
      .find((line) => line.length > 12) ?? "Assistant Insight";
  const withoutMarkdown = firstMeaningfulLine.replace(/\*\*/g, "").replace(/`/g, "");

  return withoutMarkdown.length > 72 ? `${withoutMarkdown.slice(0, 69)}...` : withoutMarkdown;
}

function createExcerpt(content: string) {
  const trimmed = content.trim();

  return trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
}

export default function AssistantPage() {
  const notes = useNotesStore((state) => state.notes);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const notesSyncMode = useNotesStore((state) => state.syncMode);
  const tasks = useTasksStore((state) => state.tasks);
  const loadTasks = useTasksStore((state) => state.loadTasks);
  const addTask = useTasksStore((state) => state.addTask);
  const tasksSyncMode = useTasksStore((state) => state.syncMode);
  const [input, setInput] = useState("");
  const [aiMode, setAiMode] = useState<"ai" | "ollama" | "local">("local");
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [taskStatus, setTaskStatus] = useState<string | null>(null);
  const [taskCreatingId, setTaskCreatingId] = useState<string | null>(null);
  const [noteStatus, setNoteStatus] = useState<{ title: string; id: string } | null>(null);
  const [noteCreatingId, setNoteCreatingId] = useState<string | null>(null);
  const streamBufferRef = useRef("");
  const [messages, setMessages] = useState<Message[]>([
    welcomeMessage,
  ]);

  useEffect(() => {
    void loadNotes();
    void loadTasks();
  }, [loadNotes, loadTasks]);

  useEffect(() => {
    async function loadHistory() {
      setHistoryLoading(true);

      try {
        const response = await fetch("/api/assistant");

        if (!response.ok) {
          throw new Error("Could not load assistant history");
        }

      const body = (await response.json()) as { messages: ApiMessage[] };

      if (body.messages.length > 0) {
          setMessages(
            body.messages.map((message) => ({
              id: message._id,
              role: message.role,
              content: message.content,
              mode: message.mode,
            })),
          );
          setAiMode(body.messages[body.messages.length - 1]?.mode ?? "local");
        } else {
          setMessages([welcomeMessage]);
        }
      } catch {
        setError("Assistant history is unavailable. New messages will still work locally.");
      } finally {
        setHistoryLoading(false);
      }
    }

    void loadHistory();
  }, []);

  const workspaceStats = useMemo(() => {
    const openTasks = tasks.filter((task) => task.status !== "done");
    const pinnedNotes = notes.filter((note) => note.pinned);

    return {
      notes: notes.length,
      openTasks: openTasks.length,
      pinnedNotes: pinnedNotes.length,
      syncMode: notesSyncMode === "database" && tasksSyncMode === "database" ? "database" : "local",
    };
  }, [notes, notesSyncMode, tasks, tasksSyncMode]);

  const sendMessage = async (value = input) => {
    const prompt = value.trim();

    if (!prompt || loading) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: `user-${Date.now()}`,
        role: "user",
        content: prompt,
        mode: aiMode,
      },
    ]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(typeof body.error === "string" ? body.error : "AI request failed");
      }

      const mode = (response.headers.get("X-AI-Mode") as "ai" | "ollama" | "local" | null) ?? "local";
      const assistantId = `assistant-${messages.length}-${prompt.replace(/[^a-z0-9]+/gi, "-").slice(0, 32)}`;
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      streamBufferRef.current = "";

      setAiMode(mode);
      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: "assistant",
          content: "",
          mode,
        },
      ]);

      if (!reader) {
        throw new Error("AI response stream unavailable");
      }

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        streamBufferRef.current = `${streamBufferRef.current}${chunk}`;

        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  content: streamBufferRef.current,
                }
              : message,
          ),
        );
      }

      if (!streamBufferRef.current.trim()) {
        throw new Error("AI returned an empty response");
      }
    } catch (requestError) {
      const answer = createWorkspaceAnswer(prompt, notes, tasks);

      setAiMode("local");
      setError(
        requestError instanceof Error
          ? "AI provider unavailable. Showing a local workspace response."
          : "AI provider unavailable. Showing a local workspace response.",
      );
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: answer,
          mode: "local",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = async () => {
    setError(null);
    setTaskStatus(null);
    setNoteStatus(null);
    setMessages([welcomeMessage]);
    setAiMode("local");

    try {
      await fetch("/api/assistant", {
        method: "DELETE",
      });
    } catch {
      setError("Could not clear saved chat history.");
    }
  };

  const createTaskFromMessage = async (message: Message) => {
    if (taskCreatingId) {
      return;
    }

    const title = createTaskTitleFromMessage(message.content);

    setTaskCreatingId(message.id);
    setTaskStatus(null);

    try {
      await addTask({
        title,
        context: "AI Assistant",
        due: "Today",
      });
      setTaskStatus(`Task created: ${title}`);
    } catch {
      setTaskStatus("Could not create task from this answer.");
    } finally {
      setTaskCreatingId(null);
    }
  };

  const saveMessageAsNote = async (message: Message) => {
    if (noteCreatingId) {
      return;
    }

    const title = createNoteTitleFromMessage(message.content);

    setNoteCreatingId(message.id);
    setNoteStatus(null);

    try {
      const id = await addNote({
        title,
        category: "AI Assistant",
        content: message.content,
        excerpt: createExcerpt(message.content),
        summary: "Saved from an assistant response.",
      });

      setNoteStatus({ title, id });
    } catch {
      setError("Could not save this answer as a note.");
    } finally {
      setNoteCreatingId(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
            <div className="flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
              <Sparkles size={14} />
              Neurovault AI
            </div>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-5xl">
              AI Assistant
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-white/50 md:text-base">
              Ask questions across your notes, generate revision prompts, and turn scattered knowledge into next actions. Running in {workspaceStats.syncMode} mode with {aiMode === "ai" ? "Grok AI" : aiMode === "ollama" ? "Ollama local AI" : "local fallback"} responses.
            </p>

            <div className="mt-9 space-y-4">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => void sendMessage(suggestion)}
                  disabled={loading}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-left text-sm text-white/70 transition-all duration-300 hover:border-violet-400/20 hover:bg-violet-400/10 hover:text-white sm:p-5"
                >
                  <span>{suggestion}</span>
                  <Wand2 size={16} className="shrink-0 text-violet-300" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-5 backdrop-blur-xl">
              <NotebookPen size={18} className="text-[#AF77D5]" />
              <p className="mt-4 text-3xl font-bold text-white">{workspaceStats.notes}</p>
              <p className="mt-2 text-xs text-white/40">Notes indexed</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-5 backdrop-blur-xl">
              <CheckCircle2 size={18} className="text-emerald-300" />
              <p className="mt-4 text-3xl font-bold text-white">{workspaceStats.openTasks}</p>
              <p className="mt-2 text-xs text-white/40">Open tasks</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-5 backdrop-blur-xl">
              <Sparkles size={18} className="text-violet-300" />
              <p className="mt-4 text-3xl font-bold text-white">{workspaceStats.pinnedNotes}</p>
              <p className="mt-2 text-xs text-white/40">Pinned notes</p>
            </div>
          </div>
        </div>

        <div className="flex min-h-[620px] flex-col rounded-3xl border border-white/10 bg-[#120632]/58 p-6 backdrop-blur-2xl sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-400/10 p-3 text-violet-300">
                <Bot size={22} />
              </div>

              <div>
                <p className="text-sm text-white/45">Conversation</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">Workspace Chat</h2>
              </div>
            </div>

            <button
              onClick={() => void clearChat()}
              className="inline-flex h-10 items-center justify-center rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-xs font-medium text-white/60 transition hover:bg-[#532D84]/22 hover:text-white"
            >
              New Chat
            </button>
          </div>

          <div className="mt-7 flex-1 space-y-4 overflow-y-auto pr-1">
            {historyLoading && (
              <div className="flex max-w-[88%] items-center gap-3 rounded-3xl border border-white/10 bg-[#120632]/44 p-5 text-sm text-white/50">
                <Loader2 size={16} className="animate-spin text-violet-300" />
                Loading saved conversation...
              </div>
            )}

            {messages.map((message) => {
              const canCreateTask =
                message.role === "assistant" &&
                message.id !== "welcome" &&
                message.content.trim().length > 0 &&
                !loading;

              return (
                <div
                  key={message.id}
                  className={`max-w-[88%] ${
                    message.role === "user" ? "ml-auto" : ""
                  }`}
                >
                  <div
                    className={`whitespace-pre-line rounded-3xl p-5 text-sm leading-7 ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] text-white"
                        : "border border-violet-400/20 bg-violet-400/10 text-white/70"
                    }`}
                  >
                    {message.content}
                  </div>

                  {canCreateTask && (
                    <div className="mt-3 flex flex-wrap gap-3">
                      <button
                        onClick={() => void createTaskFromMessage(message)}
                        disabled={taskCreatingId === message.id}
                        className="inline-flex h-10 items-center gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 text-xs font-medium text-emerald-200 transition hover:bg-emerald-400/15 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {taskCreatingId === message.id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Plus size={14} />
                        )}
                        Create Task
                      </button>

                      <button
                        onClick={() => void saveMessageAsNote(message)}
                        disabled={noteCreatingId === message.id}
                        className="inline-flex h-10 items-center gap-2 rounded-2xl border border-[#AF77D5]/18 bg-[#532D84]/16 px-4 text-xs font-medium text-[#AF77D5] transition hover:bg-[#7E4EAC]/15 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {noteCreatingId === message.id ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <NotebookPen size={14} />
                        )}
                        Save as Note
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex max-w-[88%] items-center gap-3 rounded-3xl border border-violet-400/20 bg-violet-400/10 p-5 text-sm text-white/60">
                <Loader2 size={16} className="animate-spin text-violet-300" />
                Thinking across your workspace...
              </div>
            )}

            {error && (
              <div className="max-w-[88%] rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5 text-sm leading-7 text-amber-100/80">
                {error}
              </div>
            )}

            {taskStatus && (
              <div className="max-w-[88%] rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm leading-7 text-emerald-100/80">
                {taskStatus}
              </div>
            )}

            {noteStatus && (
              <div className="max-w-[88%] rounded-3xl border border-[#AF77D5]/18 bg-[#532D84]/16 p-5 text-sm leading-7 text-[#AF77D5]/75">
                Saved note:{" "}
                <Link href={`/notes/${noteStatus.id}`} className="font-medium text-[#AF77D5] underline underline-offset-4">
                  {noteStatus.title}
                </Link>
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
            className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#120632]/44 p-3"
          >
            <Brain size={18} className="ml-1 shrink-0 text-violet-300" />
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Neurovault AI..."
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30"
            />
            <button
              disabled={!input.trim() || loading}
              className="rounded-xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-3 py-2 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <CornerDownLeft size={16} />}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
