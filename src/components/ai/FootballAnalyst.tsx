"use client";

import { useState, useRef, useEffect } from "react";
import { Loader2, Send, RotateCcw, ChevronRight } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface AnalysisResult {
  directAnswer?: string;
  tacticalContext?: string;
  africanAngle?: string;
  watchNext?: string;
  error?: string;
}

const SUGGESTED_QUESTIONS = [
  "Who are the best African players in the Premier League right now?",
  "Explain the high press and which teams use it best",
  "What makes Pep Guardiola's system different from others?",
  "Who was the greatest African footballer of all time?",
];

function parseContent(raw: string): AnalysisResult {
  try {
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
  } catch {}
  return { directAnswer: raw };
}

export default function FootballAnalyst() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(question: string) {
    if (!question.trim() || loading) return;
    const userMsg: ChatMessage = { role: "user", content: question };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/football", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          conversationHistory: messages.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: JSON.stringify(data) },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: JSON.stringify({
            directAnswer: err instanceof Error ? err.message : "Something went wrong.",
          }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col" style={{ minHeight: "560px" }}>
      <div className="flex-1 space-y-6 mb-6">
        {messages.length === 0 && (
          <div>
            <p className="text-slate-500 font-[family-name:var(--font-inter)] text-sm mb-3">
              Ask anything about football:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="flex items-center gap-2 p-3 text-left bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-xl text-sm text-slate-700 font-[family-name:var(--font-inter)] transition-colors group"
                >
                  <ChevronRight
                    size={14}
                    className="text-amber-400 shrink-0 group-hover:translate-x-0.5 transition-transform"
                  />
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => {
          if (msg.role === "user") {
            return (
              <div key={i} className="flex justify-end">
                <div className="max-w-sm bg-[#0F172A] text-white px-4 py-3 rounded-2xl rounded-br-sm font-[family-name:var(--font-inter)] text-sm leading-relaxed">
                  {msg.content}
                </div>
              </div>
            );
          }

          const parsed = parseContent(msg.content);
          return (
            <div key={i} className="flex justify-start">
              <div className="max-w-2xl w-full space-y-3">
                {parsed.directAnswer && (
                  <p className="text-slate-900 font-[family-name:var(--font-inter)] text-[15px] leading-relaxed font-medium">
                    {parsed.directAnswer}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {parsed.tacticalContext && (
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-1.5">
                        Tactical
                      </p>
                      <p className="text-xs text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                        {parsed.tacticalContext}
                      </p>
                    </div>
                  )}
                  {parsed.africanAngle && (
                    <div className="p-3 bg-green-50 border border-green-100 rounded-xl">
                      <p className="text-xs font-bold text-green-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-1.5">
                        African Angle
                      </p>
                      <p className="text-xs text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                        {parsed.africanAngle}
                      </p>
                    </div>
                  )}
                  {parsed.watchNext && (
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                      <p className="text-xs font-bold text-amber-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-1.5">
                        Watch Next
                      </p>
                      <p className="text-xs text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                        {parsed.watchNext}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 rounded-2xl rounded-bl-sm">
              <Loader2 size={14} className="animate-spin text-amber-500" />
              <span className="text-xs text-slate-500 font-[family-name:var(--font-inter)]">
                Analysing…
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-0 pt-4 bg-white border-t border-slate-100">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about football…"
            className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-xl text-sm font-[family-name:var(--font-inter)] focus:outline-none focus:border-amber-400 transition-colors"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-3 bg-amber-400 text-slate-900 rounded-xl hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => setMessages([])}
              title="New conversation"
              className="p-3 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <RotateCcw size={16} />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
