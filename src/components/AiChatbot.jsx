"use client";

import { useState } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I'm Atiqur's AI Assistant. Ask me anything about his skills, projects, or hiring!",
    },
  ]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* চ্যাট উইন্ডো খোলা থাকলে */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
          {/* হেডার */}
          <div className="p-4 bg-emerald-500 text-slate-950 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Bot className="w-5 h-5" />
              <span>Atiqur AI Assistant</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-emerald-600/30 p-1 rounded-lg transition-colors"
              aria-label="Close Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* মেসেজ তালিকা */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 text-sm bg-slate-50 dark:bg-slate-950">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl leading-relaxed ${
                    msg.role === "user"
                      ? "bg-emerald-500 text-slate-950 font-medium rounded-br-none"
                      : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-slate-500 animate-pulse">
                AI is typing...
              </div>
            )}
          </div>

          {/* ইনপুট ফর্ম */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Atiqur..."
              className="flex-1 px-3 py-2 text-sm rounded-xl bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 rounded-xl transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* নিচের ভাসমান বাটন */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2 px-4 py-3.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-sm shadow-lg shadow-emerald-500/25 transition-all"
      >
        <MessageSquare className="w-5 h-5" />
        <span>Ask AI</span>
      </button>
    </div>
  );
}
