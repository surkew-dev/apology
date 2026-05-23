import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

// Anxious thoughts a long-distance person has — answered honestly
const THOUGHTS = [
  { thought: "does she even think about me when we're not talking?", answer: "I hope so. I think about you when I'm doing nothing." },
  { thought: "what if the distance just slowly kills this?", answer: "not if we don't let it. I'm not letting it." },
  { thought: "what if she deserves someone who's actually there?", answer: "maybe. but I'm trying to be there in every way I can." },
  { thought: "what if I say sorry and she doesn't respond?", answer: "then at least she'll know. and I'll know I tried." },
];

export const SceneThoughtsAtNight = ({ onComplete }: Props) => {
  const [idx, setIdx] = useState(-1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [phase, setPhase] = useState(0);

  const stars = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 80,
    size: 0.8 + Math.random() * 1.8, delay: Math.random() * 5, dur: 2 + Math.random() * 3,
  })), []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];
    let t = 1500;
    THOUGHTS.forEach((_, i) => {
      timers.push(setTimeout(() => { setIdx(i); setShowAnswer(false); }, t));
      t += 2400;
      timers.push(setTimeout(() => setShowAnswer(true), t));
      t += 2800;
    });
    timers.push(setTimeout(() => setPhase(2), t + 500));
    timers.push(setTimeout(() => onComplete(), t + 5000));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden px-8">
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 0%, hsla(240,40%,10%,1), hsla(260,50%,5%,1) 70%)" }} />

      {stars.map(s => (
        <motion.div key={s.id} className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }} />
      ))}

      <div className="relative z-10 w-full max-w-md space-y-8 text-center">
        <AnimatePresence>
          {phase >= 1 && idx === -1 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-sm text-foreground/35 italic">
              3am thoughts I can't turn off:
            </motion.p>
          )}
        </AnimatePresence>

        {idx >= 0 && (
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.p key={`thought-${idx}`}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 0.7, filter: "blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="font-display text-lg md:text-2xl text-foreground/65 italic leading-relaxed">
                "{THOUGHTS[idx].thought}"
              </motion.p>
            </AnimatePresence>

            <AnimatePresence>
              {showAnswer && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2 }}
                  className="font-display text-xl md:text-2xl italic text-glow-warm leading-relaxed"
                  style={{ textShadow: "0 0 20px hsla(40,80%,65%,0.35)" }}>
                  {THOUGHTS[idx].answer}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        <AnimatePresence>
          {phase >= 2 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ duration: 2 }}
              className="font-display text-base text-foreground/40 italic">
              the thoughts don't stop. but some answers help. 🌙
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
