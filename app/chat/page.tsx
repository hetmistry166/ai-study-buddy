
"use client";

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bot,
  Send,
  Sparkles,
  User,
  Plus,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages, isLoading]);

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const userMessage = message.trim();

  if (!userMessage || isLoading) return;

  setMessages((current) => [
    ...current,
    { role: "user", content: userMessage },
  ]);

  setMessage("");
  setIsLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    setMessages((current) => [
      ...current,
      { role: "assistant", content: data.reply },
    ]);
  } catch (error) {
    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Unable to connect to AI.",
      },
    ]);
  } finally {
    setIsLoading(false);
  }
};


  const suggestions = [
    "Explain a difficult topic",
    "Help me prepare for exams",
    "Create a study plan",
    "Explain with simple examples",
  ];

  return (
    <main className="min-h-screen bg-[#080b16] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-white/10 bg-[#0c1020] p-6 md:flex md:flex-col">
          <Link href="/" className="mb-10 flex items-center gap-3">
            <div className="rounded-xl bg-linear-to-br from-purple-500 to-blue-500 p-3">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold">StudyBuddy</h1>
              <p className="text-xs text-gray-400">AI Learning Assistant</p>
            </div>
          </Link>

          <button
            onClick={() => setMessages([])}
            className="flex items-center gap-3 rounded-xl bg-purple-600 px-4 py-3 font-semibold hover:bg-purple-500"
          >
            <Plus size={19} />
            New Chat
          </button>

          <div className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Workspace
            </p>
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 text-purple-300">
              <MessageSquare size={19} />
              AI Chat
            </div>
          </div>

          <div className="mt-auto rounded-2xl border border-purple-500/20 bg-purple-500/10 p-4">
            <Sparkles className="mb-3 text-purple-400" />
            <p className="font-semibold">Study smarter</p>
            <p className="mt-1 text-xs text-gray-400">
              Your personal AI learning companion.
            </p>
          </div>
        </aside>

        <section className="flex min-h-screen flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <Link href="/" className="rounded-lg p-2 hover:bg-white/10">
                <ArrowLeft size={20} />
              </Link>
              <div>
                <h2 className="font-bold">AI Study Chat</h2>
                <p className="text-xs text-gray-400">Your learning assistant</p>
              </div>
            </div>
            <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Interface Preview
            </span>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-10">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-3xl text-center"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/20">
                  <Bot size={38} />
                </div>

                <h1 className="text-3xl font-bold md:text-4xl">
                  What are we learning today?
                </h1>
                <p className="mt-3 text-gray-400">
                  Ask questions, understand concepts, and prepare smarter.
                </p>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      onClick={() => setMessage(item)}
                      className="rounded-2xl border border-white/10 bg-white/3 p-5 text-left text-sm text-gray-300 transition hover:border-purple-500/50 hover:bg-purple-500/10"
                    >
                      <Sparkles className="mb-3 text-purple-400" size={19} />
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="w-full max-w-3xl space-y-6">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="h-9 rounded-xl bg-purple-600 p-2">
                        <Bot size={20} />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-7 ${
                        msg.role === "user"
                          ? "bg-blue-600"
                          : "border border-white/10 bg-white/5"
                      }`}
                    >
                      {msg.role === "assistant" ? (
  <div className="prose prose-invert prose-sm max-w-none prose-headings:text-purple-300 prose-a:text-blue-400 prose-strong:text-white prose-code:text-purple-300">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {msg.content}
    </ReactMarkdown>
  </div>
) : (
  msg.content
)}
                    </div>
                    {msg.role === "user" && (
                      <div className="h-9 rounded-xl bg-blue-600 p-2">
                        <User size={20} />
                      </div>
                    )}
                    {isLoading && (
  <div className="flex items-center gap-3">
    <div className="rounded-xl bg-purple-600 p-2">
      <Bot size={20} />
    </div>
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-purple-300">
      StudyBuddy is thinking...
    </div>
  </div>
)}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <div className="mx-auto w-full max-w-3xl px-5 pb-8">
           <form onSubmit={handleSubmit}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#12182a] p-3 shadow-xl"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask anything about your studies..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-gray-500"
              />
              <button
                type="submit"
               disabled={!message.trim() || isLoading}
                className="rounded-xl bg-linear-to-r from-purple-600 to-blue-600 p-3 transition hover:opacity-90 disabled:opacity-40"
              >
                <Send size={19} />
              </button>
            </form>
            <p className="mt-3 text-center text-xs text-gray-500">
              AI responses will be connected in the next step.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
