export type TaskStatus = "todo" | "done";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  title: string;
  context: string;
  due: string;
  status: TaskStatus;
  priority: TaskPriority;
};

export const tasks: Task[] = [
  {
    id: "revise-neural-networks",
    title: "Revise neural networks",
    context: "Deep Learning",
    due: "Today",
    status: "todo",
    priority: "high",
  },
  {
    id: "summarize-os-scheduling",
    title: "Summarize OS scheduling algorithms",
    context: "Systems",
    due: "Tomorrow",
    status: "todo",
    priority: "medium",
  },
  {
    id: "clean-dbms-query-notes",
    title: "Clean DBMS query optimization notes",
    context: "Computer Science",
    due: "This week",
    status: "done",
    priority: "low",
  },
];
