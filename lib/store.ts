export type LogEntry = {
  id: string;
  author: string;
  message: string;
  createdAt: string;
};

// In-memory mission log. Persists for the lifetime of the server process,
// which is sufficient for local development and demos.
const entries: LogEntry[] = [
  {
    id: "seed-1",
    author: "CAPCOM",
    message: "Apollo guidance is go for launch.",
    createdAt: new Date("2026-08-19T12:00:00.000Z").toISOString(),
  },
];

export function listEntries(): LogEntry[] {
  return [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addEntry(input: { author: string; message: string }): LogEntry {
  const entry: LogEntry = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    author: input.author.trim() || "Anonymous",
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };
  entries.push(entry);
  return entry;
}
