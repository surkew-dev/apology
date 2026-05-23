import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// A long-distance chat — the kind where every message takes courage to send
const messages = [
  { side: "me", text: "hey", time: "11:48 PM", delay: 1000 },
  { side: "me", text: "I know we haven't talked properly in a while", time: "11:48 PM", delay: 3000 },
  { side: "me", text: "I've been trying to figure out how to say this", time: "11:49 PM", delay: 6000 },
  { side: "me", text: "I'm sorry. genuinely.", time: "11:49 PM", delay: 9500 },
  { side: "them", text: "...", time: "11:52 PM", delay: 13000, isTyping: true },
];

export const SceneTypingChat = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      ...messages.slice(0, -1).map((m, i) =>
        setTimeout(() => setVisible(p => [...p, i]), m.delay)
      ),
      setTimeout(() => setShowTyping(true), 11500),
      setTimeout(() => { setShowTyping(false); setVisible(p => [...p, messages.length - 1]); }, 14500),
      setTimeout(() => setPhase(2), 16000),
      setTimeout(() => onComplete(), 21000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-4">
      <div className="w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ background: "hsla(260,25%,10%,0.95)", border: "1px solid hsla(260,30%,22%,0.4)" }}>
        {/* Header */}
        <div className="px-4 py-3 border-b flex items-center gap-3" style={{ borderColor: "hsla(260,30%,18%,0.5)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
            style={{ background: "hsla(140,40%,22%,0.8)" }}>🌿</div>
          <div>
            <p className="font-display text-sm text-foreground/80 italic">Erivan</p>
            <p className="font-body text-xs" style={{ color: showTyping ? "hsla(140,60%,65%,0.8)" : "hsla(0,0%,50%,0.5)" }}>
              {showTyping ? "typing…" : "last seen recently"}
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="px-4 py-4 space-y-2 min-h-[200px]">
          {messages.map((m, i) => visible.includes(i) && (
            <motion.div key={i}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`flex ${m.side === "me" ? "justify-end" : "justify-start"}`}>
              <div className="max-w-[80%] px-3 py-2 rounded-xl"
                style={{
                  background: m.side === "me"
                    ? "linear-gradient(135deg, hsla(280,50%,35%,0.7), hsla(320,50%,35%,0.7))"
                    : "hsla(260,25%,18%,0.8)",
                  border: m.side === "them" ? "1px solid hsla(260,30%,28%,0.4)" : "none",
                }}>
                <p className="font-display text-sm italic text-foreground/85 leading-relaxed">{m.text}</p>
                <p className="font-body text-xs text-foreground/30 mt-1 text-right">{m.time}</p>
              </div>
            </motion.div>
          ))}

          {showTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex justify-start">
              <div className="px-4 py-3 rounded-xl flex gap-1"
                style={{ background: "hsla(260,25%,18%,0.8)", border: "1px solid hsla(260,30%,28%,0.4)" }}>
                {[0,1,2].map(i => (
                  <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-foreground/40"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {phase >= 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}
            className="px-4 pb-4 text-center">
            <p className="font-display text-sm italic text-foreground/35">
              the three dots were everything. 💙
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
