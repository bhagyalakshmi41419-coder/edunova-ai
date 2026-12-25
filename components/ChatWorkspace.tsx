"use client";

import { useEffect, useState } from "react";
import {
  Menu, Plus, MessageSquare, Sun, Moon, Send,
  Sparkles, Info, X
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Chat = {
  id: string;
  title: string;
  messages: Message[];
};

export default function ChatWorkspace() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(true);
  const [sidebar, setSidebar] = useState(false);
  const [about, setAbout] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("edunova-chats");
      if (saved) setChats(JSON.parse(saved));
      setDark(localStorage.getItem("edunova-theme") !== "light");
    } catch {
      // Start with an empty history if storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("edunova-chats", JSON.stringify(chats));
      localStorage.setItem("edunova-theme", dark ? "dark" : "light");
    } catch {
      // Chat remains usable even if storage is full.
    }
  }, [chats, dark, ready]);

  const current = chats.find((chat) => chat.id === active);
  const messages = current?.messages ?? [];

  function newChat() {
    setActive(null);
    setMessage("");
    setSidebar(false);
  }

  async function sendMessage() {
    const text = message.trim();
    if (!text || loading || !ready) return;

    const id = active ?? crypto.randomUUID();
    const userMessage: Message = { role: "user", content: text };

    if (active) {
      setChats((prev) => prev.map((chat) =>
        chat.id === id
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      ));
    } else {
      setChats((prev) => [{
        id,
        title: text.slice(0, 35),
        messages: [userMessage],
      }, ...prev]);
      setActive(id);
    }

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "Unable to get an AI response.");
      }

      setChats((prev) => prev.map((chat) =>
        chat.id === id
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { role: "assistant", content: data.reply },
              ],
            }
          : chat
      ));
    } catch {
      setChats((prev) => prev.map((chat) =>
        chat.id === id
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                {
                  role: "assistant",
                  content: "Connection failed. Please try again.",
                },
              ],
            }
          : chat
      ));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={`flex min-h-screen ${
      dark ? "bg-[#10121c] text-white" : "bg-slate-50 text-slate-900"
    }`}>
      {sidebar && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
          onClick={() => setSidebar(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-20 w-64 flex-col
        border-r p-4 md:static md:flex
        ${sidebar ? "flex" : "hidden"}
        ${dark ? "bg-[#191c29] border-slate-700" : "bg-white border-slate-200"}`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-violet-400">EduNova AI</h1>
          <button className="md:hidden" onClick={() => setSidebar(false)}
            aria-label="Close sidebar"><X size={20} /></button>
        </div>

        <button onClick={newChat}
          className="flex items-center gap-2 rounded-xl bg-violet-600
          hover:bg-violet-500 p-3 text-white">
          <Plus size={20} /> New chat
        </button>

        <p className="mt-6 mb-3 text-xs uppercase tracking-wider opacity-60">
          Chat history
        </p>

        <nav className="flex-1 overflow-y-auto space-y-1">
          {chats.map((chat) => (
            <button key={chat.id}
              onClick={() => { setActive(chat.id); setSidebar(false); }}
              className={`flex w-full items-center gap-2 rounded-lg p-3 text-left
                ${active === chat.id ? "bg-violet-600/20" : "hover:bg-slate-500/10"}`}>
              <MessageSquare size={16} className="shrink-0" />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </nav>

        <button onClick={() => setDark(!dark)}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-500/10">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          {dark ? "Light mode" : "Dark mode"}
        </button>
        <button onClick={() => { setAbout(true); setSidebar(false); }}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-500/10">
          <Info size={18} /> About EduNova
        </button>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-slate-500/20 p-4">
          <button onClick={() => setSidebar(true)} className="md:hidden"
            aria-label="Open sidebar"><Menu size={22} /></button>
          <Sparkles className="text-violet-400" size={22} />
          <span className="font-semibold">EduNova AI</span>
          <span className="ml-auto text-xs opacity-60">AI Assistant</span>
        </header>

        <div className="flex-1 w-full max-w-3xl mx-auto p-5 space-y-5">
          {messages.length === 0 && (
            <div className="text-center mt-16 md:mt-28">
              <Sparkles size={42} className="mx-auto text-violet-400 mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold">
                How can I help you?
              </h2>
              <p className="mt-3 opacity-70">
                Learn smarter. Explore further. Achieve more.
              </p>
            </div>
          )}

          {messages.map((item, index) => (
            <div key={index}
              className={`rounded-2xl p-4 whitespace-pre-wrap break-words
                ${item.role === "user"
                  ? "ml-8 bg-violet-600 text-white"
                  : dark ? "mr-8 bg-[#202435]" : "mr-8 bg-slate-200"}`}>
              <p className="text-xs font-semibold mb-2 opacity-70">
                {item.role === "user" ? "You" : "EduNova AI"}
              </p>
              {item.content}
            </div>
          ))}
          {loading && <p className="text-violet-400">Thinking...</p>}
        </div>

        <footer className="w-full max-w-3xl mx-auto p-4">
          <form onSubmit={(event) => {
            event.preventDefault();
            void sendMessage();
          }} className={`flex items-center gap-2 rounded-2xl border p-2
            ${dark ? "bg-[#202435] border-slate-600" : "bg-white border-slate-300"}`}>
            <input value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask EduNova AI anything..."
              className="flex-1 min-w-0 bg-transparent p-3 outline-none" />
            <button type="submit" disabled={loading || !message.trim() || !ready}
              aria-label="Send message"
              className="rounded-xl bg-violet-600 p-3 text-white disabled:opacity-40">
              <Send size={19} />
            </button>
          </form>
          <p className="text-center text-xs opacity-50 mt-3">
            Founded by Himakarthik Saladgu
          </p>
        </footer>
      </section>

      {about && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 p-5">
          <div role="dialog" aria-modal="true" aria-label="About EduNova AI"
            className={`w-full max-w-sm rounded-2xl p-6
              ${dark ? "bg-[#191c29]" : "bg-white text-slate-900"}`}>
            <button onClick={() => setAbout(false)} aria-label="Close"
              className="float-right"><X size={20} /></button>
            <h2 className="text-2xl font-bold text-violet-400">EduNova AI</h2>
            <p className="mt-4">Founder: Himakarthik Saladgu</p>
            <p className="mt-2 opacity-70">Version 1.0.0</p>
          </div>
        </div>
      )}
    </main>
  );
}
