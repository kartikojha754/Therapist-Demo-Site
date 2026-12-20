import { useEffect, useId, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

const N8N_AGENT_URL = '/api/n8n-chat';

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Hi! Have a quick question about sessions, pricing, or booking? Ask me anything.',
  },
];

const ALLOWED_SCROLL_TARGETS = new Set(['#home', '#about', '#faqs']);

function parseAgentResponse(data) {
  const rawText =
    data?.output_text ??
    data?.output?.[0]?.content?.[0]?.text ??
    (typeof data?.output === 'string' ? data.output : '');

  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    return {
      reply: parsed.reply || rawText || "Sorry, I didn't catch that. Could you try again?",
      action: parsed.action || 'none',
    };
  } catch {
    return {
      reply: rawText || "Sorry, I didn't catch that. Could you try again?",
      action: 'none',
    };
  }
}

export function ChatWidget({ onOpenSchedule, onOpenIntake }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const actionTimerRef = useRef(null);
  const panelId = useId();
  const titleId = useId();

  useEffect(() => {
    return () => clearTimeout(actionTimerRef.current);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleAction = (action) => {
    if (!action || action === "none") return;

    // Main page sections only
    if (action === "#home" || action === "#about" || action === "#faqs") {
      document.querySelector(action)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Only open the 2-card Schedule modal when asked to book (never jump straight to the intake form)
    if (action === "open_schedule") {
      onOpenSchedule?.();
      return;
    }

    // Explicitly ignore direct form redirects
    // (open_intake_consult / open_intake_session are blocked here)
  };

  const handleSend = async (event) => {
    event.preventDefault();
    const userMessage = inputValue.trim();
    if (!userMessage || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: userMessage },
    ]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch(N8N_AGENT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: userMessage }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const { reply, action } = parseAgentResponse(data);

      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}`, sender: 'bot', text: reply },
      ]);

      clearTimeout(actionTimerRef.current);
      actionTimerRef.current = setTimeout(() => handleAction(action), 400);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: 'I couldn’t reach the assistant right now. Please try again in a moment or use the Schedule button above.',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Expandable Chat Panel */}
      {isOpen && (
        <section
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          className="fixed bottom-[88px] right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[360px] h-[440px] max-h-[calc(100svh-120px)] flex flex-col overflow-hidden rounded-2xl border border-[#8C7258]/25 bg-[#F7F3EE] shadow-2xl shadow-[#1A2B24]/25"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-[#1F3D32] px-4 py-3.5 text-[#F8FAF8]">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0"
              />
              <div>
                <h2 id={titleId} className="text-[14px] font-semibold leading-tight">
                  Therapy Assistant
                </h2>
                <p className="text-[11.5px] text-[#C9B79C]">Available 24/7</p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close chat assistant"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#F8FAF8]/80 hover:bg-white/10 hover:text-[#F8FAF8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C]"
            >
              <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F7F3EE]"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-[1.55] ${isUser
                      ? 'bg-[#1F3D32] text-[#F8FAF8] rounded-br-md'
                      : 'bg-white text-[#1C2622] border border-[#C9B79C]/40 rounded-bl-md shadow-sm'
                      }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white border border-[#C9B79C]/40 px-3.5 py-2.5 text-[13px] text-[#4B463F] shadow-sm">
                  <span className="inline-flex items-center gap-1" aria-label="Assistant is typing">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8C7258] animate-bounce [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8C7258] animate-bounce [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8C7258] animate-bounce" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-[#8C7258]/20 bg-white px-3 py-2.5"
          >
            <label htmlFor={`${panelId}-input`} className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              id={`${panelId}-input`}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question..."
              autoComplete="off"
              className="flex-1 bg-transparent px-2 py-1.5 text-[14px] text-[#1C2622] placeholder:text-[#4B463F]/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F3D32] text-[#C9B79C] hover:bg-[#162C24] active:scale-[0.96] disabled:opacity-45 disabled:cursor-not-allowed transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3D32] focus-visible:ring-offset-2"
            >
              <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Bottom-Right Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Close therapy assistant chat' : 'Open therapy assistant chat'}
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F3D32] text-[#C9B79C] shadow-lg shadow-[#1A2B24]/30 hover:bg-[#162C24] active:scale-[0.96] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9B79C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2B24]"
      >
        {isOpen ? (
          <X className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        )}

        {/* 24/7 Online Status Dot */}
        <span className="absolute right-0.5 top-0.5 flex h-3 w-3" aria-hidden="true">
          {!isOpen && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping motion-reduce:animate-none" />
          )}
          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400 border-2 border-[#1F3D32]" />
        </span>
      </button>
    </>
  );
}

export default ChatWidget;
