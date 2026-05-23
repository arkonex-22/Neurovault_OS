"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  FolderKanban,
  Layers3,
  Plus,
  Pin,
  Sparkles,
} from "lucide-react";

import { useNotesStore } from "@/stores/use-notes-store";
import { useTasksStore } from "@/stores/use-tasks-store";

export default function CollectionsPage() {
  const notes = useNotesStore((state) => state.notes);
  const loadNotes = useNotesStore((state) => state.loadNotes);
  const notesSyncMode = useNotesStore((state) => state.syncMode);
  const tasks = useTasksStore((state) => state.tasks);
  const loadTasks = useTasksStore((state) => state.loadTasks);

  useEffect(() => {
    void loadNotes();
    void loadTasks();
  }, [loadNotes, loadTasks]);

  const collections = Array.from(new Set(notes.map((note) => note.category))).map((category) => {
    const categoryNotes = notes.filter((note) => note.category === category);
    const relatedTasks = tasks.filter((task) => task.context === category);
    const openTasks = relatedTasks.filter((task) => task.status !== "done");
    const pinnedNotes = categoryNotes.filter((note) => note.pinned);

    return {
      title: category,
      count: categoryNotes.length,
      description:
        categoryNotes
          .slice(0, 3)
          .map((note) => note.title)
          .join(", ") || "No notes in this collection yet.",
      openTasks: openTasks.length,
      pinnedNotes: pinnedNotes.length,
      latestNote: categoryNotes[0],
    };
  });
  const openTasks = tasks.filter((task) => task.status !== "done");
  const pinnedNotes = notes.filter((note) => note.pinned);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-10 pb-10">
      <section className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-2xl sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex w-fit items-center gap-2 rounded-full border border-[#AF77D5]/18 bg-[#532D84]/16 px-3 py-1 text-xs font-medium text-[#AF77D5]">
              <FolderKanban size={14} />
              Knowledge library
            </div>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-white md:text-5xl">
              Collections
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/50 md:text-base">
              Group your notes into study systems that are easy to revisit and expand. Running in {notesSyncMode} mode.
            </p>
          </div>

          <Link
            href="/notes"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
          >
            <Plus size={17} />
            New Note
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-white/45">Collections</p>
            <Layers3 size={18} className="text-[#AF77D5]" />
          </div>
          <p className="mt-5 text-4xl font-bold tracking-tight text-white">{collections.length}</p>
          <p className="mt-3 text-sm text-white/40">Study areas organized</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-white/45">Pinned Notes</p>
            <Pin size={18} className="text-violet-300" />
          </div>
          <p className="mt-5 text-4xl font-bold tracking-tight text-white">{pinnedNotes.length}</p>
          <p className="mt-3 text-sm text-white/40">High priority references</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-white/45">Open Tasks</p>
            <CheckCircle2 size={18} className="text-emerald-300" />
          </div>
          <p className="mt-5 text-4xl font-bold tracking-tight text-white">{openTasks.length}</p>
          <p className="mt-3 text-sm text-white/40">Actions linked to collections</p>
        </div>
      </section>

      <section className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {collections.length > 0 ? (
          collections.map((collection) => (
            <Link
              key={collection.title}
              href={`/notes?category=${encodeURIComponent(collection.title)}`}
              className="group rounded-3xl border border-white/10 bg-[#120632]/44 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#AF77D5]/18 hover:bg-[#532D84]/16 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-2xl bg-[#532D84]/16 p-3 text-[#AF77D5]">
                  <Layers3 size={22} />
                </div>

                <ArrowRight size={17} className="text-white/30 transition group-hover:text-[#AF77D5]" />
              </div>

              <h2 className="mt-8 text-2xl font-semibold text-white">{collection.title}</h2>

              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-[#532D84]/16 px-3 py-1 text-xs text-[#AF77D5]">
                  {collection.count} {collection.count === 1 ? "note" : "notes"}
                </span>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
                  {collection.openTasks} open {collection.openTasks === 1 ? "task" : "tasks"}
                </span>
                {collection.pinnedNotes > 0 && (
                  <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-200">
                    {collection.pinnedNotes} pinned
                  </span>
                )}
              </div>

              <p className="mt-5 line-clamp-2 leading-7 text-white/45">{collection.description}</p>

              {collection.latestNote && (
                <div className="mt-7 rounded-2xl border border-white/10 bg-[#120632]/48 p-4">
                  <p className="text-xs text-white/35">Latest note</p>
                  <p className="mt-2 truncate text-sm font-medium text-white/80">
                    {collection.latestNote.title}
                  </p>
                </div>
              )}
            </Link>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-[#120632]/34 p-8 text-center md:col-span-2 xl:col-span-3">
            <Sparkles size={24} className="mx-auto text-[#AF77D5]" />
            <h2 className="mt-5 text-2xl font-semibold text-white">No collections yet</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/45">
              Create your first note with a category, and NeuroVault will turn that category into a collection automatically.
            </p>
            <Link
              href="/notes"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#2E165B] via-[#532D84] to-[#7E4EAC] px-5 text-sm font-medium text-white transition hover:opacity-90"
            >
              <Plus size={17} />
              Create a note
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-white/10 bg-[#120632]/48 p-6 backdrop-blur-xl sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-[#532D84]/16 p-3 text-white/70">
              <BookOpenText size={22} />
            </div>

            <div>
              <p className="text-sm text-white/45">Library health</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">
                {notes.length} notes organized
              </h2>
            </div>
          </div>

          <Link href="/notes" className="text-sm font-medium text-[#AF77D5] hover:text-white">
            Review notes
          </Link>
        </div>
      </section>
    </div>
  );
}
