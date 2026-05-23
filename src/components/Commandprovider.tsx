"use client";

import { useRouter } from "next/navigation";
import {
  Bot,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  NotebookPen,
  Search,
} from "lucide-react";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNotesStore } from "@/stores/use-notes-store";

type CommandContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CommandContext = createContext<CommandContextValue | null>(null);

export const useCommand = () => useContext(CommandContext);

const navigationCommands = [
  {
    label: "Dashboard",
    description: "Return to your workspace overview",
    href: "/dashboard",
    group: "Navigation",
    icon: LayoutDashboard,
  },
  {
    label: "Notes",
    description: "Search and browse your study notes",
    href: "/notes",
    group: "Navigation",
    icon: NotebookPen,
  },
  {
    label: "Tasks",
    description: "Review your current study queue",
    href: "/tasks",
    group: "Navigation",
    icon: CheckSquare,
  },
  {
    label: "AI Assistant",
    description: "Ask Neurovault AI for help",
    href: "/assistant",
    group: "Navigation",
    icon: Bot,
  },
  {
    label: "Collections",
    description: "Open your organized knowledge library",
    href: "/collections",
    group: "Navigation",
    icon: FolderKanban,
  },
];

export default function CommandProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const notes = useNotesStore((state) => state.notes);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = useMemo(
    () => [
      ...navigationCommands,
      ...notes.map((note) => ({
        label: note.title,
        description: `Open ${note.category} note`,
        href: `/notes/${note.id}`,
        group: "Notes",
        icon: NotebookPen,
      })),
    ],
    [notes],
  );

  const filteredCommands = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) {
      return commands;
    }

    return commands.filter((command) => {
      const searchableText = `${command.label} ${command.description} ${command.group}`.toLowerCase();

      return searchableText.includes(search);
    });
  }, [commands, query]);

  const runCommand = (href: string) => {
    router.push(href);
    setCommandOpen(false);
    setQuery("");
    setSelectedIndex(0);
  };

  const setCommandOpen = (nextOpen: boolean) => {
    if (nextOpen) {
      setQuery("");
      setSelectedIndex(0);
    }

    setOpen(nextOpen);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setCommandOpen(true);
      }

      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <CommandContext.Provider value={{ open, setOpen: setCommandOpen }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#070117]/68 px-4 pt-24 backdrop-blur-md sm:pt-32"
          onClick={() => setCommandOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#070117]/90 shadow-[0_24px_80px_rgba(0,0,0,0.42)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5 text-white/60">
              <Search size={19} className="shrink-0" />

              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setSelectedIndex((current) =>
                      Math.min(current + 1, filteredCommands.length - 1),
                    );
                  }

                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setSelectedIndex((current) => Math.max(current - 1, 0));
                  }

                  if (event.key === "Enter" && filteredCommands[selectedIndex]) {
                    event.preventDefault();
                    runCommand(filteredCommands[selectedIndex].href);
                  }
                }}
                placeholder="Search pages, notes, and actions..."
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
              />
            </div>

            <div className="max-h-[420px] overflow-y-auto p-3">
              {filteredCommands.length > 0 ? (
                <div className="space-y-2">
                  {filteredCommands.map((command, index) => {
                    const Icon = command.icon;
                    const isSelected = index === selectedIndex;

                    return (
                      <button
                        key={command.href}
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={() => runCommand(command.href)}
                        className={`flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-200 ${
                          isSelected
                            ? "bg-white/[0.08] text-white"
                            : "text-white/65 hover:bg-[#532D84]/16 hover:text-white"
                        }`}
                      >
                        <span className="rounded-2xl border border-white/10 bg-[#532D84]/16 p-3 text-[#AF77D5]">
                          <Icon size={18} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {command.label}
                          </span>

                          <span className="mt-1 block truncate text-xs text-white/40">
                            {command.description}
                          </span>
                        </span>

                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/35">
                          {command.group}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="px-4 py-12 text-center">
                  <p className="text-sm font-medium text-white">No commands found</p>
                  <p className="mt-2 text-sm text-white/40">
                    Try searching for notes, tasks, dashboard, or assistant.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-white/35">
              <span>Use arrow keys to move</span>
              <span>Enter to open, Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </CommandContext.Provider>
  );
}
