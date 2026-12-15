import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Loader2,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const CHAT_MAX_LEN = 500;
const FIT_MAX_LEN = 3000;
const REQUEST_TIMEOUT_MS = 15000;

const STARTER_CHIPS = [
  "What projects has he built?",
  "How many years of experience does he have?",
  "Is the employee policy chatbot finished?",
  "What is his notice period and location?",
];

/**
 * Safely render simple **bold** inline markdown without dangerouslySetInnerHTML.
 */
function renderFormattedText(text) {
  if (!text) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ChatWidget({ isOpen, onOpen, onClose }) {
  const [tab, setTab] = useState("chat");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Ask me anything about Rohit's experience, skills, or projects—or switch to Fit Checker to compare a job description.",
      sources: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [jdInput, setJdInput] = useState("");
  const [fitResult, setFitResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const listEndRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      abortRef.current?.abort();
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  async function callChatApi(mode, message) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, message }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          ok: false,
          error:
            data.error ||
            "The assistant is unavailable right now. Please use the Contact section.",
        };
      }
      return {
        ok: true,
        answer: data.answer,
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
    } catch (err) {
      if (err?.name === "AbortError" && !timedOut) {
        return { ok: false, aborted: true };
      }
      return {
        ok: false,
        error: timedOut
          ? "The request timed out. Please try again or use the Contact section."
          : "Could not reach the assistant right now. Please try again or use the Contact section.",
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async function sendChat(questionText) {
    const trimmed = questionText.trim();
    if (!trimmed || trimmed.length > CHAT_MAX_LEN || loading) return;

    setError("");
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const result = await callChatApi("chat", trimmed);
    setLoading(false);
    if (result.aborted) return;
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessages((prev) => [
      ...prev,
      { role: "assistant", text: result.answer, sources: result.sources },
    ]);
  }

  async function runFitCheck(e) {
    e.preventDefault();
    const trimmed = jdInput.trim();
    if (!trimmed || trimmed.length > FIT_MAX_LEN || loading) return;

    setError("");
    setFitResult(null);
    setLoading(true);

    const result = await callChatApi("fit", trimmed);
    setLoading(false);
    if (result.aborted) return;
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setFitResult({ answer: result.answer, sources: result.sources });
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label="Open Rohit AI assistant"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] font-semibold text-sm px-4 py-3 rounded-full shadow-xl shadow-black/50 transition-transform hover:scale-105 cursor-pointer"
      >
        <Sparkles className="w-4 h-4" aria-hidden="true" />
        <span>Ask AI</span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rohit AI Assistant"
      className="fixed inset-3 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[430px] sm:h-[min(610px,calc(100dvh-2.5rem))] z-50 flex flex-col rounded-3xl bg-[#16181D] border border-white/10 shadow-2xl shadow-black/70 overflow-hidden"
    >
      {/* Header */}
      <div className="shrink-0 px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0E0F12]/70">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-[#FF6B2C]/15 border border-[#FF6B2C]/40 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-white leading-tight">
              Rohit AI Assistant
            </p>
            <p className="font-mono text-[11px] text-[#9CA3AF]">
              Grounded RAG · Source-cited
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close AI assistant"
          className="p-2 rounded-full text-[#9CA3AF] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="shrink-0 px-4 pt-3 pb-2 border-b border-white/5 flex gap-2 bg-[#0E0F12]/40">
        <button
          type="button"
          onClick={() => {
            setTab("chat");
            setError("");
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-xl transition-colors cursor-pointer ${
            tab === "chat"
              ? "bg-[#FF6B2C] text-[#0E0F12] font-semibold"
              : "bg-white/5 text-[#9CA3AF] hover:text-white"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ask AI</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("fit");
            setError("");
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-xl transition-colors cursor-pointer ${
            tab === "fit"
              ? "bg-[#FF6B2C] text-[#0E0F12] font-semibold"
              : "bg-white/5 text-[#9CA3AF] hover:text-white"
          }`}
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Fit Checker</span>
        </button>
      </div>

      {/* Body */}
      {tab === "chat" ? (
        <>
          <div
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-4 text-sm"
          >
            {/* Starter Chips */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 pb-1">
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={loading}
                    onClick={() => sendChat(chip)}
                    className="text-left text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#FF6B2C]/15 border border-white/10 hover:border-[#FF6B2C]/40 text-[#F4F4F5] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#FF6B2C] text-[#0E0F12] font-medium"
                      : "bg-[#0E0F12] border border-white/10 text-[#F4F4F5]"
                  }`}
                >
                  {msg.role === "user" ? msg.text : renderFormattedText(msg.text)}
                </div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {msg.sources.map((src) => (
                      <span
                        key={src}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#9CA3AF]"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF6B2C]" />
                <span>Searching Rohit&apos;s knowledge base...</span>
              </div>
            )}

            {error && (
              <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-200">
                {error}{" "}
                <a
                  href="#contact"
                  onClick={onClose}
                  className="underline text-white font-medium"
                >
                  Go to Contact
                </a>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChat(input);
            }}
            className="p-3 border-t border-white/10 bg-[#0E0F12]/70"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                aria-label="Ask a question about Rohit"
                value={input}
                maxLength={CHAT_MAX_LEN}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, or experience..."
                className="flex-1 bg-[#16181D] border border-white/10 focus:border-[#FF6B2C] rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#9CA3AF]/60 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-right font-mono text-[10px] text-[#9CA3AF]">
              {input.length}/{CHAT_MAX_LEN}
            </p>
          </form>
        </>
      ) : (
        <div className="flex-1 flex flex-col overflow-y-auto p-4 gap-4">
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            Paste a job description below. The Fit Checker compares it strictly
            against Rohit&apos;s documented skills and experience—highlighting
            strong matches, partial matches, and honest gaps.
          </p>

          <form onSubmit={runFitCheck} className="flex flex-col gap-2">
            <textarea
              rows={5}
              aria-label="Paste job description"
              value={jdInput}
              maxLength={FIT_MAX_LEN}
              onChange={(e) => setJdInput(e.target.value)}
              placeholder="Paste job description here (up to 3,000 characters)..."
              className="w-full bg-[#0E0F12] border border-white/10 focus:border-[#FF6B2C] rounded-2xl p-3 text-xs sm:text-sm text-white placeholder:text-[#9CA3AF]/60 outline-none resize-none"
            />
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#9CA3AF]">
                {jdInput.length}/{FIT_MAX_LEN}
              </span>
              <button
                type="submit"
                disabled={loading || !jdInput.trim()}
                className="inline-flex items-center gap-1.5 bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] font-semibold text-xs px-4 py-2 rounded-full disabled:opacity-40 transition-colors cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <span>Check Fit</span>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="rounded-2xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-200">
              {error}
            </div>
          )}

          {fitResult && (
            <div className="rounded-2xl bg-[#0E0F12] border border-white/10 p-4 text-xs sm:text-sm text-[#F4F4F5] leading-relaxed whitespace-pre-wrap">
              {renderFormattedText(fitResult.answer)}
              {fitResult.sources.length > 0 && (
                <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                  {fitResult.sources.map((src) => (
                    <span
                      key={src}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#9CA3AF]"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
