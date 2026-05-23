import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// A long-distance chat that trails off — then a late-night message he finally sends
const CONVO = [
  { from: "them", text: "hey", time: "11:22 PM" },
  { from: "me", text: "hey", time: "11:22 PM" },
  { from: "them", text: "still awake?", time: "11:23 PM" },
  { from: "me", text: "yeah. couldn't sleep.", time: "11:23 PM" },
  { from: "them", text: "same", time: "11:24 PM" },
];

const FINAL = { from: "me", text: "I miss talking to you. properly. like before.", time: "11:31 PM", isKey: true };

export const SceneLastMessage = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [showFinal, setShowFinal] = useState(false);
  const [showRead, setShowRead] = useState(false);
  const [showDots, setShowDots] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      ...CONVO.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1000 + i * 1200)
      ),
      setTimeout(() => setShowFinal(true), 1000 + CONVO.length * 1200 + 1000),
      setTimeout(() => setShowRead(true), 1000 + CONVO.length * 1200 + 3000),
      setTimeout(() => setShowDots(true), 1000 + CONVO.length * 1200 + 4500),
      setTimeout(() => setPhase(2), 1000 + CONVO.length * 1200 + 7000),
      setTimeout(() => onComplete(), 1000 + CONVO.length * 1200 + 11000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-4">
      <div className="w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ background: "hsla(260,25%,10%,0.95)", border: "1px solid hsla(260,30%,22%,0.4)" }}>
        <div className="px-4 py-3 border-b flex items-center gap-3" style={{ borderColor: "hsla(260,30%,18%,0.5)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
            style={{ background: "hsla(140,40%,20%,0.8)" }}>🌿</div>
          <div>
            <p className="font-display text-sm text-foreground/80 italic">Erivan</p>
            <p className="font-body text-xs text-foreground/35">Zakho, Kurdistan</p>
          </div>
        </div>

        <div className="px-4 py-4 space-y-2 min-h-[220px]">
          {CONVO.map((m, i) => visible.includes(i) && (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className="max-w-[80%] px-3 py-2 rounded-xl"
                style={{
                  background: m.from === "me"
                    ? "linear-gradient(135deg, hsla(280,50%,35%,0.7), hsla(320,50%,35%,0.7))"
                    : "hsla(260,25%,18%,0.8)",
                  border: m.from === "them" ? "1px solid hsla(260,30%,28%,0.4)" : "none",
                }}>
                <p className="font-display text-sm italic text-foreground/85">{m.text}</p>
                <p className="font-body text-xs text-foreground/25 mt-0.5 text-right">{m.time}</p>
              </div>
            </motion.div>
          ))}

          {showFinal && (
            <motion.div initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="flex justify-end">
              <div className="max-w-[85%] px-3 py-2 rounded-xl"
                style={{ background: "linear-gradient(135deg, hsla(320,55%,40%,0.8), hsla(280,55%,40%,0.8))",
                  boxShadow: "0 0 15px hsla(320,60%,50%,0.2)" }}>
                <p className="font-display text-sm italic text-foreground/95 leading-relaxed">{FINAL.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <p className="font-body text-xs text-foreground/35">{FINAL.time}</p>
                  {showRead && <span className="text-xs" style={{ color: "hsla(200,80%,65%,0.8)" }}>✓✓</span>}
                </div>
              </div>
            </motion.div>
          )}

          {showDots && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
            className="px-4 pb-4 text-center">
            <p className="font-display text-sm italic text-foreground/35">
              she's typing. and I'm barely breathing. 💙
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
