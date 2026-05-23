"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpenText,
  Clock3,
  FileText,
  Layers3,
  Pin,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

import { categories as seedCategories } from "@/lib/notes";
import type { Note } from "@/lib/notes";
import { useNotesStore } from "@/stores/use-notes-store";

type NoteSort = "recent" | "title" | "category";

function countWords(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function sortNotes(notes: Note[], sort: NoteSort) {
  const pinnedFirst = [...notes].sort((left, right) => Number(right.pinned) - Number(left.pinned));

  if (sort === "title") {
    return pinnedFirst.sort((left, right) => left.title.localeCompare(right.title));
  }

  if (sort === "category") {
    return pinnedFirst.sort((left, right) => left.category.localeCompare(right.category));
  }

  return pinnedFirst;
}

function NotesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const notes = useNotesStore((state) => state.notes);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const addNote = useNotesStore((state) => state.addNote);
  const syncMode = useNotesStore((state) => state.syncMode);
  const categories = useMemo(
    () => ["All", ...Array.from(new Set([...seedCategories.slice(1), ...notes.map((note) => note.category)]))],
    [notes],
  );
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory || "All");
  const [sort, setSort] = useState<NoteSort>("recent");
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI/ML");
  const [content, setContent] = useState("");
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = notes.filter((note) => {
      const searchText = `${note.title} ${note.category} ${note.excerpt} ${note.content} ${note.summary}`.toLowerCase();
      const matchesSearch = searchText.includes(query);
      const matchesCategory = activeCategory === "All" || note.category === activeCategory;
      const matchesPinned = !pinnedOnly || note.pinned;

      return matchesSearch && matchesCategory && matchesPinned;
    });

    return sortNotes(matches, sort);
  }, [activeCategory, notes, pinnedOnly, search, sort]);

  const totalWords = notes.reduce((sum, note) => sum + countWords(note.content), 0);
  const pinnedNotes = notes.filter((note) => note.pinned);
  const libraryStats = [
    {
      label: "Notes",
      value: String(notes.length),
      detail: "Knowledge nodes",
      icon: FileText,
    },
    {
      label: "Pinned",
      value: String(pinnedNotes.length),
      detail: "High-value notes",
      icon: Pin,
    },
    {
      label: "Categories",
      value: String(Math.max(categories.length - 1, 0)),
      detail: "Active collections",
      icon: Layers3,
    },
    {
      label: "Words",
      value: totalWords.toLocaleString(),
      detail: "Study material",
      icon: BookOpenText,
    },
  ];

  const createNote = async () => {
    const id = await addNote({
      title,
      category,
      content,
      pinned,
    });

    setTitle("");
    setCategory("AI/ML");
    setContent("");
    setPinned(false);
    setCreateOpen(false);
    router.push(`/notes/${id}`);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
        <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex w-fit items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
                <Sparkles size={14} />
                Knowledge layer
              </div>

              <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-5xl">
                Notes
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
                Capture, organize, and turn your study material into AI-ready knowledge. Running in {syncMode} mode.
              </p>
            </div>

            <button
              onClick={() => setCreateOpen(true)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
            >
              <Plus size={17} />
              New Note
            </button>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {libraryStats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-white/45">{stat.label}</p>
                  <Icon size={17} className="text-violet-300" />
                </div>
                <p className="mt-5 text-4xl font-bold tracking-tight text-white">{stat.value}</p>
                <p className="mt-3 text-sm text-white/40">{stat.detail}</p>
              </div>
            );
          })}
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm text-white/45">Library</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Knowledge Vault</h2>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <label className="relative block min-w-0 lg:w-80">
                <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search title, content, summary..."
                  className="h-10 w-full rounded-2xl border border-white/10 bg-[#120632]/44 pl-10 pr-4 text-xs font-medium text-white outline-none placeholder:text-white/30"
                />
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setPinnedOnly((value) => !value)}
                  className={`inline-flex h-10 items-center gap-2 rounded-2xl border px-4 text-xs font-medium transition ${
                    pinnedOnly
                      ? "border-violet-400/30 bg-violet-400/10 text-violet-200"
                      : "border-white/10 bg-[#120632]/44 text-white/60 hover:bg-[#532D84]/22 hover:text-white"
                  }`}
                >
                  <Pin size={14} />
                  Pinned
                </button>

                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as NoteSort)}
                  className="h-10 rounded-2xl border border-white/10 bg-[#120632] px-4 text-xs font-medium text-white/70 outline-none"
                  aria-label="Sort notes"
                >
                  <option value="recent">Recent first</option>
                  <option value="title">Title A-Z</option>
                  <option value="category">Category A-Z</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-2xl border px-4 py-2 text-sm transition-all duration-300 ${
                    isActive
                      ? "border-violet-500/30 bg-violet-500/10 text-violet-200"
                      : "border-white/10 bg-[#120632]/44 text-white/70 hover:bg-[#532D84]/22 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {filteredNotes.length > 0 ? (
          <section className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {filteredNotes.map((note) => (
              <Link
                href={`/notes/${note.id}`}
                key={note.id}
                className="group relative block min-h-72 overflow-hidden rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/20 hover:bg-[#532D84]/16 sm:p-7"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -top-10 right-0 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" />
                </div>

                <div className="relative flex items-start justify-between gap-4">
                  <div className="max-w-full truncate rounded-2xl border border-white/10 bg-[#120632]/48 px-3 py-1 text-xs text-violet-300">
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

                <div className="relative mt-9 flex flex-wrap items-center gap-3 text-xs text-white/35">
                  <span className="inline-flex items-center gap-2">
                    <Clock3 size={14} className="shrink-0" />
                    Updated {note.updated}
                  </span>
                  <span>{countWords(note.content)} words</span>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <section className="rounded-3xl border border-dashed border-white/10 bg-[#120632]/34 p-10 text-center">
            <SlidersHorizontal size={24} className="mx-auto text-white/35" />
            <p className="mt-4 text-sm font-medium text-white">No notes match this view</p>
            <p className="mt-2 text-sm text-white/40">Clear a filter or create a new note to keep building the vault.</p>
          </section>
        )}
      </div>

      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#02000A]/72 px-4 pt-20 backdrop-blur-md"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#120632] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-white/45">Create note</p>
                <h2 className="mt-1 text-2xl font-semibold text-white">New Knowledge Node</h2>
              </div>

              <button
                onClick={() => setCreateOpen(false)}
                className="rounded-2xl border border-white/10 bg-[#120632]/44 p-2 text-white/60 transition hover:bg-[#532D84]/22 hover:text-white"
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
                  className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none placeholder:text-white/30"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <label className="block">
                  <span className="text-sm text-white/50">Category</span>
                  <input
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    placeholder="AI/ML"
                    className="mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#120632]/44 px-4 text-sm text-white outline-none placeholder:text-white/30"
                  />
                </label>

                <button
                  onClick={() => setPinned((value) => !value)}
                  className={`h-12 rounded-2xl border px-5 text-sm transition ${
                    pinned
                      ? "border-violet-400/30 bg-violet-400/10 text-violet-200"
                      : "border-white/10 bg-[#120632]/44 text-white/60 hover:bg-[#532D84]/22 hover:text-white"
                  }`}
                >
                  {pinned ? "Pinned" : "Pin note"}
                </button>
              </div>

              <label className="block">
                <span className="text-sm text-white/50">Content</span>
                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Write the first version of your note..."
                  rows={8}
                  className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-[#120632]/44 px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-white/30"
                />
              </label>
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setCreateOpen(false)}
                className="h-12 rounded-2xl border border-white/10 bg-[#120632]/44 px-5 text-sm text-white/70 transition hover:bg-[#532D84]/22 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={() => void createNote()}
                disabled={!title.trim()}
                className="h-12 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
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
