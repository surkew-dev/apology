import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const ScenePassedNote = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [unfolding, setUnfolding] = useState(false);
  const [lineIdx, setLineIdx] = useState(-1);
  const [typed, setTyped] = useState<Record<number, number>>({});

  const LINES = [
    "okay don't read this out loud",
    "but I keep thinking about you",
    "and I don't know what to do with that",
    "so I'm writing it down instead",
    "because saying it feels too big",
    "",
    "you make everything better",
    "just by existing",
    "",
    "— the person sitting next to you",
    "    (pretending to take notes) 📝",
  ];

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setUnfolding(true), 2800),
      setTimeout(() => setPhase(2), 3500),
    ];

    let t = 4200;
    LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setLineIdx(i), t));
      t += Math.max(line.length * 28, 600);
    });

    timers.push(setTimeout(() => setPhase(3), t + 800));
    timers.push(setTimeout(() => onComplete(), t + 5800));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (lineIdx < 0 || !LINES[lineIdx]) return;
    const line = LINES[lineIdx];
    if (!line) return;
    const currentLen = typed[lineIdx] ?? 0;
    if (currentLen >= line.length) return;
    const t = setTimeout(() => {
      setTyped(prev => ({ ...prev, [lineIdx]: (prev[lineIdx] ?? 0) + 1 }));
    }, 28);
    return () => clearTimeout(t);
  }, [lineIdx, typed]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase === 1 && !unfolding && (
          <motion.div
            key="folded"
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="w-32 h-16 rounded-sm flex items-center justify-center"
              style={{
                background: "hsla(45,25%,90%,0.95)",
                border: "1px solid hsla(45,20%,70%,0.4)",
                boxShadow: "2px 3px 12px hsla(0,0%,0%,0.25)",
              }}>
              <p className="font-body text-xs text-gray-400 italic">for you 💛</p>
            </div>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-center mt-3 font-body text-xs text-muted-foreground italic">
              someone slipped this to you
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && phase < 3 && (
          <motion.div
            key="unfolded"
            initial={{ scaleY: 0.1, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-xs"
            style={{ transformOrigin: "top" }}
          >
            <div className="rounded-sm px-6 py-5 space-y-0.5 relative"
              style={{
                background: "linear-gradient(180deg, hsla(45,30%,91%,0.97) 0%, hsla(45,25%,89%,0.97) 100%)",
                boxShadow: "3px 5px 20px hsla(0,0%,0%,0.3)",
                borderTop: "1px solid hsla(45,20%,80%,0.5)",
              }}>
              {/* Ruled lines */}
              {Array.from({ length: 11 }, (_, i) => (
                <div key={i} className="absolute left-4 right-4"
                  style={{ top: `${22 + i * 24}px`, height: 1, background: "hsla(210,30%,70%,0.15)" }} />
              ))}

              {/* Red margin line */}
              <div className="absolute top-0 bottom-0 left-10"
                style={{ width: 1, background: "hsla(0,50%,70%,0.2)" }} />

              <p className="font-body text-[10px] text-gray-400 mb-3 italic">
                — passed note —
              </p>

              {LINES.slice(0, lineIdx + 1).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="leading-6"
                  style={{
                    fontFamily: "'Quicksand', cursive",
                    fontSize: "0.78rem",
                    color: i >= 6 && i <= 7
                      ? "hsla(320, 45%, 38%, 0.95)"
                      : "hsla(30, 20%, 22%, 0.85)",
                    minHeight: "1.5rem",
                  }}
                >
                  {line ? line.slice(0, typed[i] ?? 0) : "\u00A0"}
                  {i === lineIdx && (typed[i] ?? 0) < (line?.length ?? 0) && line && (
                    <span className="inline-block w-[1.5px] h-[0.9em] bg-gray-500/60 ml-px animate-pulse align-middle" />
                  )}
                </motion.p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              Some things are easier written down.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              But I mean every word. 📝
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
