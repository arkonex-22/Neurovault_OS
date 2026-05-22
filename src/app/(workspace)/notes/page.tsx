"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Sparkles, Clock3, Pin, Plus, X } from "lucide-react";

import { categories as seedCategories } from "@/lib/notes";
import { useNotesStore } from "@/stores/use-notes-store";

function NotesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const notes = useNotesStore((state) => state.notes);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const syncMode = useNotesStore((state) => state.syncMode);
  const categories = ["All", ...Array.from(new Set([...seedCategories.slice(1), ...notes.map((note) => note.category)]))];
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI/ML");
  const [content, setContent] = useState("");

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  const filteredNotes = notes.filter((note) => {
    const searchText = `${note.title} ${note.category} ${note.excerpt}`.toLowerCase();
    const matchesSearch = searchText.includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || note.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const createNote = async () => {
    const id = await addNote({
      title,
      category,
      content,
    });

    setTitle("");
    setCategory("AI/ML");
    setContent("");
    setCreateOpen(false);
    router.push(`/notes/${id}`);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
      <div className="space-y-7">
        <div className="flex items-start gap-4">
          <div className="mt-1 shrink-0 rounded-2xl bg-violet-500/10 p-3 text-violet-400 backdrop-blur-xl">
            <Sparkles size={20} />
          </div>

          <div className="min-w-0">
            <h1 className="text-4xl font-bold tracking-tight text-white">Notes</h1>
            <p className="mt-1 text-sm text-white/50">
              Organize knowledge beautifully and intelligently. Running in {syncMode} mode.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex h-14 w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-white/60 backdrop-blur-xl">
            <Search size={18} className="shrink-0" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/30"
            />
          </div>

          <button
            onClick={() => setCreateOpen(true)}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.01] hover:opacity-90"
          >
            <Plus size={18} />
            <span className="whitespace-nowrap">New Note</span>
          </button>

          <div className="flex flex-wrap gap-3 pt-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-2xl border px-4 py-2 text-sm transition-all duration-300 ${
                    isActive
                      ? "border-violet-500/30 bg-violet-500/10 text-violet-200"
                      : "border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {filteredNotes.map((note) => (
          <Link
            href={`/notes/${note.id}`}
            key={note.title}
            className="group relative block min-h-72 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/20 hover:bg-white/[0.05] sm:p-7"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -top-10 right-0 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <div className="relative flex items-start justify-between gap-4">
              <div className="max-w-full truncate rounded-2xl border border-white/10 bg-black/20 px-3 py-1 text-xs text-violet-300">
                {note.category}
              </div>

              {note.pinned && <Pin size={16} className="shrink-0 text-violet-400" />}
            </div>

            <div className="relative mt-7">
              <h2 className="text-xl font-semibold leading-7 text-white transition-colors duration-300 group-hover:text-violet-200">
                {note.title}
              </h2>

              <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/45">
                {note.excerpt}
              </p>
            </div>

            <div className="relative mt-9 flex items-center gap-2 text-xs text-white/35">
              <Clock3 size={14} className="shrink-0" />
              <span className="truncate">Updated {note.updated}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>

      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0f0f0f] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white/45">Create note</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">New Knowledge Node</h2>
              </div>

              <button
                onClick={() => setCreateOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 text-white/60 transition hover:bg-white/[0.06] hover:text-white"
                aria-label="Close create note dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-7 space-y-4">
              <label className="block">
                <span className="text-sm text-white/50">Title</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Graph Algorithms Revision"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Category</span>
                <input
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  placeholder="AI/ML"
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <label className="block">
                <span className="text-sm text-white/50">Content</span>
                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Write the first version of your note..."
                  rows={7}
                  className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-white/30"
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
                onClick={createNote}
                disabled={!title.trim()}
                className="h-12 rounded-2xl bg-white px-5 text-sm font-medium text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create Note
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function NotesPage() {
  return (
    <Suspense fallback={null}>
      <NotesContent />
    </Suspense>
  );
}
