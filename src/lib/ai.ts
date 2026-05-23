import "server-only";

import type { Note } from "@/lib/notes";
import type { Task } from "@/lib/tasks";

type AssistantMessage = {
  role: "system" | "user";
  content: string;
};

type XaiChatResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

type OllamaChatResponse = {
  message?: {
    content?: string;
  };
};

type OllamaStreamChunk = {
  message?: {
    content?: string;
  };
  done?: boolean;
};

const defaultXaiModel = "grok-4";
const xaiBaseUrl = "https://api.x.ai/v1";
const defaultOllamaModel = "llama3.2:3b";
const ollamaBaseUrl = "http://localhost:11434";

function formatWorkspace(notes: Note[], tasks: Task[]) {
  const noteContext = notes
    .slice(0, 12)
    .map(
      (note) =>
        `Note: ${note.title}\nCategory: ${note.category}\nPinned: ${note.pinned ? "yes" : "no"}\nSummary: ${note.summary}\nContent: ${note.content}`,
    )
    .join("\n\n");
  const taskContext = tasks
    .slice(0, 12)
    .map(
      (task) =>
        `Task: ${task.title}\nContext: ${task.context}\nDue: ${task.due}\nStatus: ${task.status}`,
    )
    .join("\n\n");

  return [
    noteContext ? `NOTES\n${noteContext}` : "NOTES\nNo notes yet.",
    taskContext ? `TASKS\n${taskContext}` : "TASKS\nNo tasks yet.",
  ].join("\n\n");
}

export async function generateAssistantResponse({
  prompt,
  notes,
  tasks,
}: {
  prompt: string;
  notes: Note[];
  tasks: Task[];
}) {
  const provider = process.env.AI_PROVIDER ?? (process.env.XAI_API_KEY ? "xai" : "ollama");
  const messages: AssistantMessage[] = [
    {
      role: "system",
      content:
        "You are NeuroVault AI, a premium study and productivity assistant. Use only the provided workspace notes and tasks unless the user asks for general reasoning. Be concise, practical, and action-oriented. When helpful, return numbered next steps.",
    },
    {
      role: "user",
      content: `Workspace context:\n${formatWorkspace(notes, tasks)}\n\nUser request:\n${prompt}`,
    },
  ];

  if (provider === "ollama") {
    return generateOllamaResponse(messages);
  }

  const apiKey = process.env.XAI_API_KEY;

  if (!apiKey) {
    return {
      mode: "local" as const,
      content: null,
    };
  }

  const response = await fetch(`${process.env.XAI_BASE_URL ?? xaiBaseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.XAI_MODEL ?? defaultXaiModel,
      messages,
      temperature: 0.4,
      max_tokens: 700,
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(details || "AI provider request failed");
  }

  const data = (await response.json()) as XaiChatResponse;
  const content = data.choices?.[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("AI provider returned an empty response");
  }

  return {
    mode: "ai" as const,
    content,
  };
}

export async function generateAssistantResponseStream({
  prompt,
  notes,
  tasks,
}: {
  prompt: string;
  notes: Note[];
  tasks: Task[];
}) {
  const provider = process.env.AI_PROVIDER ?? (process.env.XAI_API_KEY ? "xai" : "ollama");
  const messages: AssistantMessage[] = [
    {
      role: "system",
      content:
        "You are NeuroVault AI, a premium study and productivity assistant. Use only the provided workspace notes and tasks unless the user asks for general reasoning. Be concise, practical, and action-oriented. When helpful, return numbered next steps.",
    },
    {
      role: "user",
      content: `Workspace context:\n${formatWorkspace(notes, tasks)}\n\nUser request:\n${prompt}`,
    },
  ];

  if (provider === "ollama") {
    return {
      mode: "ollama" as const,
      stream: await createOllamaTextStream(messages),
    };
  }

  const response = await generateAssistantResponse({
    prompt,
    notes,
    tasks,
  });

  return {
    mode: response.mode,
    stream: new ReadableStream<string>({
      start(controller) {
        controller.enqueue(response.content ?? "");
        controller.close();
      },
    }),
  };
}

export async function generateNoteSummary({
  title,
  category,
  content,
}: {
  title: string;
  category: string;
  content: string;
}) {
  const provider = process.env.AI_PROVIDER ?? (process.env.XAI_API_KEY ? "xai" : "ollama");
  const messages: AssistantMessage[] = [
    {
      role: "system",
      content:
        "You summarize study notes for NeuroVault. Return a concise, useful summary in 2-4 sentences. Focus on what the user should remember and what to review next.",
    },
    {
      role: "user",
      content: `Title: ${title}\nCategory: ${category}\nContent:\n${content}`,
    },
  ];

  if (provider === "ollama") {
    return generateOllamaResponse(messages);
  }

  const apiKey = process.env.XAI_API_KEY;

  if (!apiKey) {
    return {
      mode: "local" as const,
      content: createLocalNoteSummary(content),
    };
  }

  const response = await fetch(`${process.env.XAI_BASE_URL ?? xaiBaseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.XAI_MODEL ?? defaultXaiModel,
      messages,
      temperature: 0.3,
      max_tokens: 280,
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(details || "AI provider request failed");
  }

  const data = (await response.json()) as XaiChatResponse;
  const summary = data.choices?.[0]?.message?.content?.trim();

  if (!summary) {
    throw new Error("AI provider returned an empty summary");
  }

  return {
    mode: "ai" as const,
    content: summary,
  };
}

function createLocalNoteSummary(content: string) {
  const trimmed = content.trim();

  if (!trimmed) {
    return "No content yet. Add study material before generating a summary.";
  }

  return trimmed.length > 360 ? `${trimmed.slice(0, 357)}...` : trimmed;
}

async function generateOllamaResponse(messages: AssistantMessage[]) {
  const response = await fetch(`${process.env.OLLAMA_BASE_URL ?? ollamaBaseUrl}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OLLAMA_MODEL ?? defaultOllamaModel,
      messages,
      stream: false,
      options: {
        temperature: 0.4,
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(details || "Ollama request failed");
  }

  const data = (await response.json()) as OllamaChatResponse;
  const content = data.message?.content?.trim();

  if (!content) {
    throw new Error("Ollama returned an empty response");
  }

  return {
    mode: "ollama" as const,
    content,
  };
}

async function createOllamaTextStream(messages: AssistantMessage[]) {
  const response = await fetch(`${process.env.OLLAMA_BASE_URL ?? ollamaBaseUrl}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OLLAMA_MODEL ?? defaultOllamaModel,
      messages,
      stream: true,
      options: {
        temperature: 0.4,
      },
    }),
  });

  if (!response.ok || !response.body) {
    const details = await response.text().catch(() => "");
    throw new Error(details || "Ollama stream request failed");
  }

  const decoder = new TextDecoder();

  return new ReadableStream<string>({
    async start(controller) {
      const reader = response.body?.getReader();
      let buffer = "";

      if (!reader) {
        controller.close();
        return;
      }

      try {
        while (true) {
          const { done, value } = await reader.read();

          if (done) {
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();

            if (!trimmed) {
              continue;
            }

            const chunk = JSON.parse(trimmed) as OllamaStreamChunk;
            const content = chunk.message?.content;

            if (content) {
              controller.enqueue(content);
            }
          }
        }

        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });
}
