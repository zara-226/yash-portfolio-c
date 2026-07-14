'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw } from 'lucide-react';
import BotOrb from '@/components/BotOrb';
import { aiResponses } from '@/lib/data';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  typing?: boolean;
}

const MENU: Array<{ label: string; emoji: string; key: string }> = [
  { emoji: '👨', label: 'About Yash', key: 'about' },
  { emoji: '🚀', label: 'Projects', key: 'projects' },
  { emoji: '💻', label: 'Skills', key: 'skills' },
  { emoji: '🏢', label: 'Experience', key: 'experience' },
  { emoji: '📄', label: 'Resume', key: 'resume' },
  { emoji: '📞', label: 'Contact Info', key: 'contact' },
  { emoji: '💼', label: 'Available to Hire?', key: 'hiring' },
  { emoji: '🛠️', label: 'Technologies', key: 'technologies' },
];

// After each answer, show relevant follow-up options
const FOLLOW_UPS: Record<string, string[]> = {
  about:        ['projects', 'skills', 'experience', 'hiring'],
  projects:     ['skills', 'technologies', 'hiring', 'contact'],
  skills:       ['projects', 'technologies', 'experience', 'about'],
  experience:   ['projects', 'skills', 'about', 'contact'],
  resume:       ['about', 'projects', 'experience', 'contact'],
  contact:      ['about', 'projects', 'hiring'],
  hiring:       ['contact', 'projects', 'skills', 'experience'],
  technologies: ['skills', 'projects', 'about', 'hiring'],
};

const EXTRA_RESPONSES: Record<string, string> = {
  experience: `Yash has **2.5+ years** of professional experience across 3 companies:\n\n🏢 **Percipience Labs LLP** (Apr 2025 – Present)\nNode.js + React Native Developer · Mumbai WFH\nBuilding microservices with RabbitMQ, Docker & Jenkins CI/CD.\n\n🏢 **FortuneTalk LLP** (Mar–Apr 2025)\nNode.js + React Native Developer · Noida\nReal-time chat, payment integrations, WebSocket APIs.\n\n🏢 **SG Looming Technologies** (Mar 2024 – Feb 2025)\nNode.js + React Native Developer · Udaipur\nBuilt the full SocialOut platform (Vendor + User apps).`,
};

const ALL_RESPONSES = { ...aiResponses, ...EXTRA_RESPONSES };

function getLabel(key: string): string {
  return MENU.find((m) => m.key === key)?.label ?? key;
}

function getEmoji(key: string): string {
  return MENU.find((m) => m.key === key)?.emoji ?? '💬';
}

function TypedMessage({ content, onDone }: { content: string; onDone: () => void }) {
  const [displayed, setDisplayed] = useState('');
  const pos = useRef(0);

  useEffect(() => {
    pos.current = 0;
    setDisplayed('');
    const iv = setInterval(() => {
      if (pos.current < content.length) {
        setDisplayed(content.slice(0, pos.current + 1));
        pos.current++;
      } else {
        clearInterval(iv);
        onDone();
      }
    }, 10);
    return () => clearInterval(iv);
  }, [content, onDone]);

  return (
    <span
      className="whitespace-pre-wrap text-sm leading-relaxed text-white/85"
      dangerouslySetInnerHTML={{
        __html: displayed
          .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#E62429;font-weight:700">$1</strong>')
          .replace(/\n/g, '<br/>'),
      }}
    />
  );
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showFollowUps, setShowFollowUps] = useState(false);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(true);
  const [typingDone, setTypingDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  // Close when clicking outside the chat window
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(e.target as Node)) {
        const button = e.target as HTMLElement;
        if (button.closest('button[data-bot-button]')) return;
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  }, [messages, open, showFollowUps]);

  const handleTypingDone = useCallback(() => {
    setTypingDone(true);
    setShowFollowUps(true);
  }, []);

  const handleSelect = (key: string) => {
    if (isTyping) return;

    const userLabel = `${getEmoji(key)} ${getLabel(key)}`;
    const userMsg: Message = { id: nextId.current++, role: 'user', content: userLabel };
    const typingMsg: Message = { id: nextId.current++, role: 'assistant', content: '', typing: true };

    setShowMenu(false);
    setShowFollowUps(false);
    setTypingDone(false);
    setMessages((m) => [...m, userMsg, typingMsg]);
    setIsTyping(true);
    setLastKey(key);

    setTimeout(() => {
      const response = ALL_RESPONSES[key] || ALL_RESPONSES['default'];
      setMessages((m) => {
        const filtered = m.filter((msg) => !msg.typing);
        return [...filtered, { id: nextId.current++, role: 'assistant', content: response }];
      });
      setIsTyping(false);
    }, 900);
  };

  const reset = () => {
    setMessages([]);
    setShowMenu(true);
    setShowFollowUps(false);
    setLastKey(null);
    setTypingDone(false);
    setIsTyping(false);
  };

  const latestAssistantId = [...messages].reverse().find((m) => m.role === 'assistant' && !m.typing)?.id;
  const followUpKeys = lastKey ? (FOLLOW_UPS[lastKey] ?? Object.keys(FOLLOW_UPS).slice(0, 4)) : [];

  return (
    <>
      {/* Floating button — walking + vibrating Iron Man bot */}
      <motion.button
        data-bot-button
        className="fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-full"
        style={{
          background: open
            ? 'linear-gradient(145deg, #1a1e2e, #0d111e)'
            : 'linear-gradient(145deg, #1a1e2e, #0d111e)',
          boxShadow: open
            ? '0 0 20px rgba(42,111,230,0.25), 0 0 50px rgba(255,107,53,0.1)'
            : '0 0 28px rgba(255,107,53,0.45), 0 0 60px rgba(42,111,230,0.2)',
          border: '1.5px solid rgba(255,165,50,0.45)',
        }}
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={!open ? {
          x: [0, -3, 3, -2, 2, 0],
          y: [0, -2, -1, -3, -1, 0],
          rotate: [-4, 4, -3, 3, -2, 0],
        } : {}}
        transition={!open ? {
          duration: 0.6,
          repeat: Infinity,
          repeatDelay: 1.5,
          ease: 'easeInOut',
        } : {}}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={20} className="text-white/80" />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              {/* Walking bounce wrapper */}
              <motion.div
                animate={{
                  y: [0, -4, 0],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <BotOrb size={36} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {!open && (
          <>
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1.5px solid rgba(255,120,50,0.5)' }}
              animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
            {/* Second staggered ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(230,36,41,0.4)' }}
              animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.8 }}
            />
            {/* Walking footsteps glow */}
            <motion.div
              className="absolute -bottom-1 left-1/2 h-1 w-3 -translate-x-1/2 rounded-full"
              style={{ background: 'rgba(230,36,41,0.3)', filter: 'blur(2px)' }}
              animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={chatRef}
            className="fixed bottom-24 right-6 z-[100] flex flex-col overflow-hidden rounded-3xl"
            style={{
              width: 370,
              maxHeight: '78vh',
              background: 'rgba(6,10,26,0.97)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(230,36,41,0.18)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(230,36,41,0.06)',
            }}
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 24 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{
                background: 'linear-gradient(135deg, rgba(230,36,41,0.09), rgba(255,182,39,0.09))',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
                style={{
                  background: 'linear-gradient(145deg, #1a1e2e, #0d111e)',
                  border: '1.5px solid rgba(255,165,50,0.5)',
                  boxShadow: '0 0 12px rgba(255,107,53,0.3)',
                }}
              >
                <BotOrb size={28} />
                <span
                  className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 bg-emerald-400"
                  style={{ borderColor: 'rgba(6,10,26,0.97)' }}
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">Yash AI</p>
                <p className="text-xs text-white/40">Ask me anything about Yash</p>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={reset}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white/30 transition-colors hover:bg-white/08 hover:text-white/60"
                  title="New conversation"
                >
                  <RefreshCw size={14} />
                </button>
              )}
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              {/* Main menu */}
              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    className="p-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Welcome */}
                    <motion.div
                      className="mb-5 flex gap-3"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
                        style={{
                          background: 'linear-gradient(145deg, #12151f, #0a0d18)',
                          border: '1px solid rgba(255,165,50,0.35)',
                          boxShadow: '0 0 8px rgba(255,107,53,0.2)',
                        }}
                      >
                        <BotOrb size={20} />
                      </div>
                      <div
                        className="rounded-2xl rounded-tl-sm px-4 py-3"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        <p className="text-sm leading-relaxed text-white/80">
                          Hello! I&apos;m <strong style={{ color: '#E62429' }}>Yash AI</strong>.<br />
                          I know everything about Yash&apos;s work.<br />
                          <span className="text-white/50">What would you like to know?</span>
                        </p>
                      </div>
                    </motion.div>

                    {/* Topic buttons */}
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
                      Choose a topic
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {MENU.map((item, i) => (
                        <motion.button
                          key={item.key}
                          onClick={() => handleSelect(item.key)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all"
                          style={{
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: 'rgba(255,255,255,0.65)',
                          }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 + i * 0.04 }}
                          whileHover={{
                            background: 'rgba(230,36,41,0.08)',
                            borderColor: 'rgba(230,36,41,0.3)',
                            color: '#E62429',
                            scale: 1.02,
                          }}
                        >
                          <span className="text-base leading-none">{item.emoji}</span>
                          <span className="text-xs leading-tight">{item.label}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Conversation */}
              {messages.length > 0 && (
                <div className="p-4 pt-5">
                  {messages.map((msg) => {
                    const isLatest = msg.id === latestAssistantId;
                    if (msg.role === 'user') {
                      return (
                        <motion.div
                          key={msg.id}
                          className="mb-4 flex justify-end"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                        >
                          <div
                            className="max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm font-medium text-white"
                            style={{
                              background: 'linear-gradient(135deg, rgba(230,36,41,0.2), rgba(255,182,39,0.2))',
                              border: '1px solid rgba(230,36,41,0.25)',
                            }}
                          >
                            {msg.content}
                          </div>
                        </motion.div>
                      );
                    }

                    return (
                      <motion.div
                        key={msg.id}
                        className="mb-4 flex gap-3"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <div
                          className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full"
                          style={{
                            background: 'linear-gradient(145deg, #12151f, #0a0d18)',
                            border: '1px solid rgba(255,165,50,0.35)',
                            boxShadow: '0 0 8px rgba(255,107,53,0.2)',
                          }}
                        >
                          <BotOrb size={19} />
                        </div>
                        <div
                          className="flex-1 rounded-2xl rounded-tl-sm px-4 py-3"
                          style={{
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.07)',
                          }}
                        >
                          {msg.typing ? (
                            <div className="flex gap-1.5 py-1">
                              {[0, 1, 2].map((i) => (
                                <motion.span
                                  key={i}
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ background: '#E6242999' }}
                                  animate={{ y: [0, -5, 0] }}
                                  transition={{ duration: 0.55, delay: i * 0.12, repeat: Infinity }}
                                />
                              ))}
                            </div>
                          ) : isLatest && !typingDone ? (
                            <TypedMessage content={msg.content} onDone={handleTypingDone} />
                          ) : (
                            <span
                              className="whitespace-pre-wrap text-sm leading-relaxed text-white/85"
                              dangerouslySetInnerHTML={{
                                __html: msg.content
                                  .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#E62429;font-weight:700">$1</strong>')
                                  .replace(/\n/g, '<br/>'),
                              }}
                            />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Follow-up options */}
                  <AnimatePresence>
                    {showFollowUps && !isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-2"
                      >
                        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">
                          What else would you like to know?
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {followUpKeys.map((key, i) => (
                            <motion.button
                              key={key}
                              onClick={() => handleSelect(key)}
                              className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-all"
                              style={{
                                background: 'rgba(230,36,41,0.07)',
                                border: '1px solid rgba(230,36,41,0.2)',
                                color: 'rgba(230,36,41,0.75)',
                              }}
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.07 }}
                              whileHover={{
                                background: 'rgba(230,36,41,0.15)',
                                borderColor: 'rgba(230,36,41,0.45)',
                                color: '#E62429',
                                scale: 1.04,
                              }}
                            >
                              <span>{getEmoji(key)}</span>
                              <span>{getLabel(key)}</span>
                            </motion.button>
                          ))}

                          {/* Back to menu */}
                          <motion.button
                            onClick={reset}
                            className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-all"
                            style={{
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              color: 'rgba(255,255,255,0.35)',
                            }}
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: followUpKeys.length * 0.07 }}
                            whileHover={{
                              background: 'rgba(255,255,255,0.07)',
                              color: 'rgba(255,255,255,0.65)',
                              scale: 1.04,
                            }}
                          >
                            <RefreshCw size={11} />
                            <span>Main menu</span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div ref={bottomRef} className="pb-4" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
