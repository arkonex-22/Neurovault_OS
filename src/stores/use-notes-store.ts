"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  createNote,
  deleteNote,
  fetchNotes,
  summarizeNote,
  updateNote,
  type NoteInput,
} from "@/lib/api-client";
import { notes as seedNotes, type Note } from "@/lib/notes";

type NotesState = {
  hasHydrated: boolean;
  loading: boolean;
  syncMode: "local" | "database";
  syncError: string | null;
  notes: Note[];
  loadNotes: () => Promise<void>;
  addNote: (input: NoteInput) => Promise<string>;
  updateNote: (id: string, input: Partial<NoteInput> & { pinned?: boolean }) => Promise<void>;
  summarizeNote: (id: string) => Promise<"ai" | "ollama" | "local">;
  deleteNote: (id: string) => Promise<void>;
  togglePinned: (id: string) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function createUniqueId(title: string, existingNotes: Note[]) {
  const baseId = slugify(title) || "untitled-note";
  const existingIds = new Set(existingNotes.map((note) => note.id));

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

function createExcerpt(content: string) {
  const trimmed = content.trim();

  if (!trimmed) {
    return "No content yet. Start writing to build this note.";
  }

  return trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      loading: false,
      syncMode: "local",
      syncError: null,
      notes: seedNotes,
      loadNotes: async () => {
        set({ loading: true });

        try {
          const databaseNotes = await fetchNotes();

          set({
            notes: databaseNotes.length > 0 ? databaseNotes : get().notes,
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
      addNote: async (input) => {
        const id = createUniqueId(input.title, get().notes);
        const content = input.content.trim();

        const note: Note = {
          id,
          title: input.title.trim() || "Untitled Note",
          category: input.category.trim() || "General",
          updated: "Just now",
          pinned: false,
          excerpt: input.excerpt?.trim() || createExcerpt(content),
          content: content || "Start writing your study content here.",
          summary:
            input.summary?.trim() ||
            "AI summary will appear here once this note has enough context.",
        };

        set((state) => ({
          notes: [note, ...state.notes],
        }));

        try {
          const databaseNote = await createNote(input);

          set((state) => ({
            notes: state.notes.map((candidate) =>
              candidate.id === id ? databaseNote : candidate,
            ),
            syncMode: "database",
            syncError: null,
          }));

          return databaseNote.id;
        } catch (error) {
          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }

        return id;
      },
      updateNote: async (id, input) => {
        const originalNote = get().notes.find((note) => note.id === id);

        set((state) => ({
          notes: state.notes.map((note) => {
            if (note.id !== id) {
              return note;
            }

            const content = input.content?.trim() ?? note.content;

            return {
              ...note,
              ...input,
              title: input.title?.trim() || note.title,
              category: input.category?.trim() || note.category,
              content,
              excerpt: input.excerpt?.trim() || createExcerpt(content),
              summary: input.summary?.trim() || note.summary,
              updated: "Just now",
            };
          }),
        }));

        try {
          const databaseNote = await updateNote(id, input);

          set((state) => ({
            notes: state.notes.map((note) => (note.id === id ? databaseNote : note)),
            syncMode: "database",
            syncError: null,
          }));
        } catch (error) {
          if (originalNote && /^[0-9a-fA-F]{24}$/.test(id)) {
            set((state) => ({
              notes: state.notes.map((note) => (note.id === id ? originalNote : note)),
            }));
          }

          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      summarizeNote: async (id) => {
        const originalNote = get().notes.find((note) => note.id === id);

        if (originalNote) {
          set((state) => ({
            notes: state.notes.map((note) =>
              note.id === id
                ? {
                    ...note,
                    summary: "Generating a fresh AI summary...",
                    updated: "Just now",
                  }
                : note,
            ),
          }));
        }

        try {
          const result = await summarizeNote(id);

          set((state) => ({
            notes: state.notes.map((note) =>
              note.id === id ? result.note : note,
            ),
            syncMode: "database",
            syncError: null,
          }));

          return result.mode;
        } catch (error) {
          if (originalNote) {
            set((state) => ({
              notes: state.notes.map((note) => (note.id === id ? originalNote : note)),
            }));
          }

          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "AI summary unavailable",
          });

          throw error;
        }
      },
      deleteNote: async (id) => {
        const originalNotes = get().notes;

        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        }));

        try {
          await deleteNote(id);

          set({
            syncMode: "database",
            syncError: null,
          });
        } catch (error) {
          if (/^[0-9a-fA-F]{24}$/.test(id)) {
            set({ notes: originalNotes });
          }

          set({
            syncMode: "local",
            syncError: error instanceof Error ? error.message : "Database unavailable",
          });
        }
      },
      togglePinned: (id) => {
        const note = get().notes.find((candidate) => candidate.id === id);

        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, pinned: !note.pinned, updated: "Just now" } : note,
          ),
        }));

        if (note) {
          void get().updateNote(id, {
            pinned: !note.pinned,
          });
        }
      },
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
    }),
    {
      name: "neurovault-notes",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
