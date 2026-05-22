export type Note = {
  id: string;
  title: string;
  category: string;
  updated: string;
  pinned: boolean;
  excerpt: string;
  content: string;
  summary: string;
};

export const notes: Note[] = [
  {
    id: "machine-learning-fundamentals",
    title: "Machine Learning Fundamentals",
    category: "AI/ML",
    updated: "2h ago",
    pinned: true,
    excerpt:
      "Core concepts for supervised learning, unsupervised learning, model evaluation, optimization, and feature engineering.",
    content:
      "Machine learning is a field of artificial intelligence that enables systems to learn patterns from data and improve performance without being explicitly programmed. It includes supervised learning, unsupervised learning, model evaluation, optimization, and feature engineering.",
    summary:
      "This note explains the foundation of ML, focusing on how models learn from data, make predictions, and improve through training.",
  },
  {
    id: "dbms-query-optimization",
    title: "DBMS Query Optimization",
    category: "Computer Science",
    updated: "5h ago",
    pinned: false,
    excerpt:
      "How query planners choose efficient execution strategies using indexes, joins, statistics, and cost estimates.",
    content:
      "Query optimization is the process of choosing an efficient execution plan for a database query. It compares possible join orders, index usage, filtering strategies, and access paths using statistics and cost estimates.",
    summary:
      "Focus on how the optimizer reduces query cost by selecting better indexes, join plans, and filter order.",
  },
  {
    id: "operating-systems-notes",
    title: "Operating Systems Notes",
    category: "Systems",
    updated: "Yesterday",
    pinned: false,
    excerpt:
      "Processes, scheduling, memory management, synchronization, deadlocks, and file system fundamentals.",
    content:
      "Operating systems manage hardware resources and provide abstractions for programs. Important topics include process management, CPU scheduling, virtual memory, synchronization, deadlocks, and file systems.",
    summary:
      "This note connects OS fundamentals around resource management, concurrency, and memory abstraction.",
  },
  {
    id: "neural-networks-revision",
    title: "Neural Networks Revision",
    category: "Deep Learning",
    updated: "Yesterday",
    pinned: true,
    excerpt:
      "Revision notes for layers, activations, loss functions, backpropagation, and training behavior.",
    content:
      "Neural networks are layered models that transform inputs through learned weights, activations, and loss-driven optimization. Backpropagation computes gradients that guide weight updates during training.",
    summary:
      "Revise the flow from layers and activations to loss, gradients, and optimization.",
  },
];

export const categories = ["All", ...Array.from(new Set(notes.map((note) => note.category)))];

export function getNoteById(id: string) {
  return notes.find((note) => note.id === id);
}

export function getNotesByCategory(category: string) {
  return notes.filter((note) => note.category === category);
}

export function getCollectionSummaries() {
  return categories
    .filter((category) => category !== "All")
    .map((category) => {
      const categoryNotes = getNotesByCategory(category);

      return {
        title: category,
        count: categoryNotes.length,
        description: categoryNotes.map((note) => note.title).join(", "),
      };
    });
}
