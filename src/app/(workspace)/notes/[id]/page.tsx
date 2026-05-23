"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, Edit3, Loader2, Pin, Save, Sparkles, Tag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { useNotesStore } from "@/stores/use-notes-store";

export default function NoteDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const note = useNotesStore((state) =>
    state.notes.find((candidate) => candidate.id === params.id),
  );
  const hasHydrated = useNotesStore((state) => state.hasHydrated);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const updateNote = useNotesStore((state) => state.updateNote);
  const summarizeNote = useNotesStore((state) => state.summarizeNote);
  const deleteNote = useNotesStore((state) => state.deleteNote);
  const togglePinned = useNotesStore((state) => state.togglePinned);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const [summaryStatus, setSummaryStatus] = useState<string | null>(null);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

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

  const saveNote = () => {
    if (!note) {
      return;
    }

    updateNote(note.id, {
      title,
      category,
      content,
      summary,
    });
    setEditing(false);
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

  if (!note && !hasHydrated) {
    return (
      <div className="mx-auto w-full max-w-5xl pb-10">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-white/50">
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

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">
          <h1 className="text-3xl font-bold text-white">Note not found</h1>
          <p className="mt-3 text-white/45">
            This note may have been deleted or does not exist in your workspace yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 pb-10">
      <div>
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
              className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
            >
              <Pin size={16} className={note.pinned ? "text-violet-300" : ""} />
              {note.pinned ? "Pinned" : "Pin"}
            </button>

            {editing ? (
              <>
                <button
                  onClick={() => setEditing(false)}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white/70 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  onClick={saveNote}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl bg-white px-4 text-sm font-medium text-black transition hover:opacity-90"
                >
                  <Save size={16} />
                  Save
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={removeNote}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 text-sm text-red-200 transition hover:bg-red-400/15 hover:text-red-100"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

                <button
                  onClick={startEditing}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl bg-white px-4 text-sm font-medium text-black transition hover:opacity-90"
                >
                  <Edit3 size={16} />
                  Edit
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl sm:p-8">
          {editing ? (
            <div className="space-y-5">
              <label className="block">
                <span className="text-sm text-white/50">Title</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Category</span>
                <input
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none"
                />
              </label>
            </div>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                <Tag size={15} />
                {note.category}
              </div>

              <h1 className="mt-7 text-4xl font-bold tracking-tight text-white">
                {note.title}
              </h1>

              <div className="mt-6 flex items-center gap-2 text-sm text-white/40">
                <Clock3 size={15} />
                Updated {note.updated}
              </div>
            </>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl sm:p-8">
          <h2 className="text-xl font-semibold text-white">
            Study Content
          </h2>

          {editing ? (
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={10}
              className="mt-7 w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-7 text-white outline-none"
            />
          ) : (
            <p className="mt-7 leading-8 text-white/55">
              {note.content}
            </p>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-violet-400" />
              <h2 className="text-xl font-semibold text-white">
                AI Summary
              </h2>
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
              rows={4}
              className="mt-7 w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-7 text-white outline-none"
            />
          ) : (
            <>
              <p className="mt-7 leading-8 text-white/55">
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
    </div>
  );
}
