
"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: string; content: string }[]
  >([]);

  function sendMessage() {
    if (!message.trim()) return;

    setMessages([
      ...messages,
      { role: "user", content: message.trim() },
    ]);

    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-slate-800 p-5">
        <h1 className="text-2xl font-bold text-cyan-400">
          EduNova AI
        </h1>
        <span className="text-sm text-slate-400">
          Learn smarter
        </span>
      </header>

      <section className="mx-auto flex min-h-[85vh] max-w-4xl flex-col p-5">
        <div className="flex-1 py-12">
          <h2 className="text-center text-4xl font-bold">
            Welcome to EduNova AI
          </h2>
          <p className="mt-4 text-center text-slate-400">
            Learn smarter. Explore further. Achieve more.
          </p>

          <div className="mt-12 space-y-4">
            {messages.length === 0 && (
              <p className="text-center text-slate-500">
                Ask a question to get started.
              </p>
            )}

            {messages.map((item, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 ${
                  item.role === "user"
                    ? "ml-auto bg-blue-700"
                    : "bg-slate-800"
                } max-w-[85%]`}
              >
                {item.content}
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2 rounded-2xl border border-slate-700 bg-slate-900 p-3"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask EduNova AI anything..."
            className="min-w-0 flex-1 bg-transparent p-3 outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950"
          >
            Send
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-slate-500">
          Founded by Himakarthik Saladagu
        </p>
      </section>
    </main>
  );
}

