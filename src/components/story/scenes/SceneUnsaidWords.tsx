import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneUnsaidWords = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  // The long-distance version: typed in a chat box, deleted before sending
  const fullText = "I really wish I could just...";

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setDeleting(true), 5000),
      setTimeout(() => setPhase(2), 7500),   // "sent nothing."
      setTimeout(() => setPhase(3), 10500),  // "and closed the app."
      setTimeout(() => setPhase(4), 13000),  // "but I meant every word I didn't send."
      setTimeout(() => onComplete(), 17000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (phase !== 1 || deleting) return;
    if (typed.length >= fullText.length) return;
    const t = setTimeout(() => setTyped(fullText.slice(0, typed.length + 1)), 75);
    return () => clearTimeout(t);
  }, [phase, typed, deleting]);

  useEffect(() => {
    if (!deleting || typed.length === 0) return;
    const t = setTimeout(() => setTyped(p => p.slice(0, -1)), 35);
    return () => clearTimeout(t);
  }, [deleting, typed]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8">
      <div className="text-center space-y-8 max-w-sm w-full">
        {phase >= 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <p className="font-display text-xs text-foreground/30 italic mb-3">message draft</p>
            <div className="w-full rounded-xl px-4 py-3 text-left"
              style={{ background: "hsla(260,25%,12%,0.8)", border: "1px solid hsla(260,30%,22%,0.4)" }}>
              <p className="font-display text-base md:text-xl italic text-foreground/75 min-h-[1.5em]">
                {typed}
                {phase === 1 && (
                  <motion.span animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.65 }}
                    className="inline-block w-0.5 h-5 bg-foreground/60 ml-0.5 align-middle" />
                )}
              </p>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-base text-foreground/50 italic">
              I sent nothing.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.7, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="font-display text-base text-foreground/55 italic">
              put my phone face down.<br/>stared at the ceiling.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl italic text-glow-warm"
              style={{ textShadow: "0 0 20px hsla(40,80%,65%,0.35)" }}>
              but I meant every word<br/>
              I didn't send. 💌
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
