
"use client";

import { useState } from "react";

export default function ChatWorkspace() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((previous) => [
      ...previous,
      { role: "user", content: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Unable to connect to EduNova AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800 p-5">
        <h1 className="text-2xl font-bold text-blue-400">
          EduNova AI
        </h1>
        <p className="text-sm text-slate-400">
          Learn smarter. Explore further. Achieve more.
        </p>
      </header>

      <section className="flex-1 w-full max-w-4xl mx-auto p-5 space-y-5">
        {messages.length === 0 && (
          <div className="text-center mt-24">
            <h2 className="text-4xl font-bold">
              Welcome to EduNova AI
            </h2>
            <p className="text-slate-400 mt-4">
              Your AI learning assistant. Ask anything to get started.
            </p>
          </div>
        )}

        {messages.map((item, index) => (
          <div
            key={index}
            className={`rounded-2xl p-4 whitespace-pre-wrap ${
              item.role === "user"
                ? "bg-blue-600 ml-10"
                : "bg-slate-800 mr-10"
            }`}
          >
            <p className="text-xs font-semibold mb-2 uppercase opacity-70">
              {item.role === "user" ? "You" : "EduNova AI"}
            </p>
            {item.content}
          </div>
        ))}

        {loading && (
          <p className="text-blue-400 animate-pulse">
            EduNova AI is thinking...
          </p>
        )}
      </section>

      <footer className="w-full max-w-4xl mx-auto p-5">
        <div className="flex gap-3">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") sendMessage();
            }}
            placeholder="Ask EduNova AI anything..."
            className="flex-1 rounded-xl bg-slate-800 border border-slate-700 p-4 outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !message.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl px-6 font-semibold"
          >
            Send
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 mt-4">
          Founded by Himakarthik Saladagu
        </p>
      </footer>
    </main>
  );
}
