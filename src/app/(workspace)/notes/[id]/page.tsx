"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpenText,
  CheckCircle2,
  Clock3,
  Copy,
  Edit3,
  FilePlus2,
  Loader2,
  Pin,
  Save,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { useNotesStore } from "@/stores/use-notes-store";
import { useTasksStore } from "@/stores/use-tasks-store";

function countWords(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function getReadingMinutes(wordCount: number) {
  return Math.max(1, Math.ceil(wordCount / 220));
}

function extractKeyPoints(content: string, summary: string) {
  const source = summary && !summary.toLowerCase().includes("ai summary will appear") ? summary : content;

  return source
    .split(/(?<=[.!?])\s+/)
    .map((point) => point.trim())
    .filter((point) => point.length > 24)
    .slice(0, 4);
}

export default function NoteDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const note = useNotesStore((state) =>
    state.notes.find((candidate) => candidate.id === params.id),
  );
  const hasHydrated = useNotesStore((state) => state.hasHydrated);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const updateNote = useNotesStore((state) => state.updateNote);
  const summarizeNote = useNotesStore((state) => state.summarizeNote);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const togglePinned = useNotesStore((state) => state.togglePinned);
  const addTask = useTasksStore((state) => state.addTask);
  const [editing, setEditing] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const [summaryStatus, setSummaryStatus] = useState<string | null>(null);
  const [taskStatus, setTaskStatus] = useState<string | null>(null);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  const noteStats = useMemo(() => {
    if (!note) {
      return [];
    }

    const words = countWords(note.content);

    return [
      {
        label: "Words",
        value: words.toLocaleString(),
      },
      {
        label: "Read",
        value: `${getReadingMinutes(words)} min`,
      },
      {
        label: "Category",
        value: note.category,
      },
    ];
  }, [note]);

  const keyPoints = useMemo(
    () => (note ? extractKeyPoints(note.content, note.summary) : []),
    [note],
  );

  const startEditing = () => {
    if (!note) {
      return;
    }

    setTitle(note.title);
    setCategory(note.category);
    setContent(note.content);
    setSummary(note.summary);
    setEditing(true);
  };

  const saveNote = async () => {
    if (!note) {
      return;
    }

    await updateNote(note.id, {
      title,
      category,
      content,
      summary,
    });
    setEditing(false);
  };

  const duplicateNote = async () => {
    if (!note) {
      return;
    }

    const id = await addNote({
      title: `${note.title} Copy`,
      category: note.category,
      content: note.content,
      summary: note.summary,
      pinned: false,
    });

    router.push(`/notes/${id}`);
  };

  const removeNote = async () => {
    if (!note) {
      return;
    }

    await deleteNote(note.id);
    router.push("/notes");
  };

  const refreshSummary = async () => {
    if (!note || summarizing) {
      return;
    }

    setSummarizing(true);
    setSummaryStatus(null);

    try {
      const mode = await summarizeNote(note.id);
      setSummaryStatus(`Summary refreshed with ${mode === "ollama" ? "Ollama local AI" : mode === "ai" ? "AI" : "local fallback"}.`);
    } catch {
      setSummaryStatus("Could not generate an AI summary right now.");
    } finally {
      setSummarizing(false);
    }
  };

  const createStudyTasks = async () => {
    if (!note) {
      return;
    }

    const points = extractKeyPoints(note.content, note.summary);
    const taskTitles = [
      `Review ${note.title}`,
      points[0] ? `Summarize: ${points[0].slice(0, 72)}` : `Summarize ${note.title}`,
      `Quiz yourself on ${note.title}`,
    ];

    await Promise.all(
      taskTitles.map((taskTitle, index) =>
        addTask({
          title: taskTitle,
          context: note.category,
          due: index === 0 ? "Today" : index === 1 ? "Tomorrow" : "This week",
          priority: index === 0 ? "high" : "medium",
          status: "todo",
        }),
      ),
    );

    setTaskStatus("Created 3 study tasks from this note.");
  };

  if (!note && !hasHydrated) {
    return (
      <div className="mx-auto w-full max-w-5xl pb-10">
        <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-8 text-white/50">
          Loading note...
        </div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="mx-auto w-full max-w-5xl pb-10">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Notes
        </Link>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#120632]/44 p-8 backdrop-blur-2xl">
          <h1 className="text-3xl font-bold text-white">Note not found</h1>
          <p className="mt-3 text-white/45">
            This note may have been deleted or does not exist in your workspace yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-6xl space-y-10 pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/notes"
            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Notes
          </Link>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => togglePinned(note.id)}
              className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
            >
              <Pin size={16} className={note.pinned ? "text-violet-300" : ""} />
              {note.pinned ? "Pinned" : "Pin"}
            </button>

            {editing ? (
              <>
                <button
                  onClick={() => setEditing(false)}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  onClick={() => void saveNote()}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-4 text-sm font-medium text-white transition hover:opacity-90"
                >
                  <Save size={16} />
                  Save
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => void duplicateNote()}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
                >
                  <Copy size={16} />
                  Duplicate
                </button>

                <button
                  onClick={() => setDeleteOpen(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 text-sm text-red-200 transition hover:bg-red-400/15 hover:text-red-100"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

                <button
                  onClick={startEditing}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-4 text-sm font-medium text-white transition hover:opacity-90"
                >
                  <Edit3 size={16} />
                  Edit
                </button>
              </>
            )}
          </div>
        </div>

        <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
          {editing ? (
            <div className="space-y-5">
              <label className="block">
                <span className="text-sm text-white/50">Title</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/48 px-4 text-sm text-white outline-none"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Category</span>
                <input
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/48 px-4 text-sm text-white outline-none"
                />
              </label>
            </div>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                <Tag size={15} />
                {note.category}
              </div>

              <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-5xl">
                {note.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/40">
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={15} />
                  Updated {note.updated}
                </span>
                {note.pinned && (
                  <span className="inline-flex items-center gap-2 text-violet-200">
                    <Pin size={15} />
                    Pinned
                  </span>
                )}
              </div>
            </>
          )}
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {noteStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl"
            >
              <p className="text-sm text-white/45">{stat.label}</p>
              <p className="mt-4 truncate text-3xl font-bold tracking-tight text-white">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 xl:grid-cols-[1fr_360px]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
              <div className="flex items-center gap-2">
                <BookOpenText size={18} className="text-violet-300" />
                <h2 className="text-xl font-semibold text-white">Study Content</h2>
              </div>

              {editing ? (
                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  rows={14}
                  className="mt-7 w-full resize-none rounded-2xl border border-white/10 bg-[#120632]/48 px-4 py-3 text-sm leading-7 text-white outline-none"
                />
              ) : (
                <p className="mt-7 whitespace-pre-wrap leading-8 text-white/55">
                  {note.content}
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-violet-400" />
                  <h2 className="text-xl font-semibold text-white">AI Summary</h2>
                </div>

                {!editing && (
                  <button
                    onClick={refreshSummary}
                    disabled={summarizing}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-violet-400/20 bg-violet-400/10 px-4 text-sm text-violet-200 transition hover:bg-violet-400/15 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {summarizing ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Sparkles size={16} />
                    )}
                    AI Summarize
                  </button>
                )}
              </div>

              {editing ? (
                <textarea
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  rows={5}
                  className="mt-7 w-full resize-none rounded-2xl border border-white/10 bg-[#120632]/48 px-4 py-3 text-sm leading-7 text-white outline-none"
                />
              ) : (
                <>
                  <p className="mt-7 whitespace-pre-wrap leading-8 text-white/55">
                    {note.summary}
                  </p>

                  {summaryStatus && (
                    <div className="mt-5 rounded-2xl border border-violet-400/20 bg-violet-400/10 p-4 text-sm text-violet-100/80">
                      {summaryStatus}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-300" />
                <h2 className="text-lg font-semibold text-white">Key Points</h2>
              </div>

              {keyPoints.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {keyPoints.map((point) => (
                    <div key={point} className="rounded-2xl border border-white/10 bg-[#120632]/48 p-4 text-sm leading-6 text-white/55">
                      {point}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-5 text-sm leading-6 text-white/40">
                  Add more content or generate an AI summary to extract stronger points.
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl">
              <div className="flex items-center gap-2">
                <FilePlus2 size={18} className="text-emerald-300" />
                <h2 className="text-lg font-semibold text-white">Study Actions</h2>
              </div>

              <p className="mt-4 text-sm leading-6 text-white/45">
                Convert this note into a focused review queue with priority and due dates.
              </p>

              <button
                onClick={() => void createStudyTasks()}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-4 text-sm font-medium text-white transition hover:opacity-90"
              >
                <FilePlus2 size={16} />
                Create Study Tasks
              </button>

              {taskStatus && (
                <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100/80">
                  {taskStatus}
                </div>
              )}
            </div>
          </aside>
        </section>
      </div>

      {deleteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#070117]/68 px-4 pt-24 backdrop-blur-md"
          onClick={() => setDeleteOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/10 bg-[#120632] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold text-white">Delete note?</h2>
            <p className="mt-3 text-sm leading-6 text-white/45">
              This will remove &quot;{note.title}&quot; from your notes library.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setDeleteOpen(false)}
                className="h-12 rounded-2xl border border-white/10 bg-[#120632]/44 px-5 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={() => void removeNote()}
                className="h-12 rounded-2xl bg-red-300 px-5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Delete Note
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
