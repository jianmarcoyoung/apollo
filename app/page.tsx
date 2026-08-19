"use client";

import { useEffect, useState } from "react";

type LogEntry = {
  id: string;
  author: string;
  message: string;
  createdAt: string;
};

export default function Home() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadEntries() {
    try {
      const res = await fetch("/api/entries", { cache: "no-store" });
      if (!res.ok) throw new Error(`Failed to load (${res.status})`);
      const data = await res.json();
      setEntries(data.entries ?? []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load entries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (message.trim().length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Failed to save (${res.status})`);
      }
      setMessage("");
      await loadEntries();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save entry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="shell">
      <header className="masthead">
        <div className="badge">A</div>
        <div>
          <h1>Apollo</h1>
          <p className="subtitle">Mission Log · Flight Operations</p>
        </div>
      </header>

      <section className="panel">
        <h2>Record a transmission</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            className="input"
            type="text"
            placeholder="Call sign (e.g. CAPCOM)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            aria-label="Call sign"
          />
          <textarea
            className="textarea"
            placeholder="Log entry…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-label="Log entry"
            rows={3}
          />
          <button className="button" type="submit" disabled={submitting}>
            {submitting ? "Transmitting…" : "Transmit"}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <h2>Flight log ({entries.length})</h2>
        {loading ? (
          <p className="muted">Establishing downlink…</p>
        ) : entries.length === 0 ? (
          <p className="muted">No entries yet. Be the first to transmit.</p>
        ) : (
          <ul className="log">
            {entries.map((entry) => (
              <li key={entry.id} className="log-item">
                <div className="log-meta">
                  <span className="call-sign">{entry.author}</span>
                  <time dateTime={entry.createdAt}>
                    {new Date(entry.createdAt).toLocaleString()}
                  </time>
                </div>
                <p className="log-message">{entry.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
