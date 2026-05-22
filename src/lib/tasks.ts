export type TaskStatus = "todo" | "done";

export type Task = {
  id: string;
  title: string;
  context: string;
  due: string;
  status: TaskStatus;
};

export const tasks: Task[] = [
  {
    id: "revise-neural-networks",
    title: "Revise neural networks",
    context: "Deep Learning",
    due: "Today",
    status: "todo",
  },
  {
    id: "summarize-os-scheduling",
    title: "Summarize OS scheduling algorithms",
    context: "Systems",
    due: "Tomorrow",
    status: "todo",
  },
  {
    id: "clean-dbms-query-notes",
    title: "Clean DBMS query optimization notes",
    context: "Computer Science",
    due: "This week",
    status: "done",
  },
];
