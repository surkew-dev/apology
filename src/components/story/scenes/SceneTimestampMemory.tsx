import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const moments = [
  { time: "2:48 AM", text: "checked if she was online", emoji: "🌙" },
  { time: "11:05 AM", text: "heard a song that reminded me of her", emoji: "🎵" },
  { time: "3:30 PM", text: "started typing a message. deleted it.", emoji: "💬" },
  { time: "7:22 PM", text: "wondered what is going on in Zakho", emoji: "🕰️" },
  { time: "11:59 PM", text: "fell asleep still thinking about her", emoji: "💭" },
];

export const SceneTimestampMemory = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleMoments, setVisibleMoments] = useState<number[]>([]);
  const [frozen, setFrozen] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase(1), 400));
    moments.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleMoments(p => [...p, i]), 1800 + i * 1200));
    });
    timers.push(setTimeout(() => setFrozen(true), 1800 + moments.length * 1200 + 500));
    timers.push(setTimeout(() => setPhase(2), 1800 + moments.length * 1200 + 2000));
    timers.push(setTimeout(() => onComplete(), 1800 + moments.length * 1200 + 6500));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 1 }}
            className="font-display text-sm text-foreground/35 italic mb-8 text-center">
            a normal day. every timestamp, she was there somehow:
          </motion.p>
        )}
      </AnimatePresence>

      <div className="w-full max-w-sm space-y-3">
        {moments.map((m, i) => (
          <AnimatePresence key={i}>
            {visibleMoments.includes(i) && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-4">
                <span className="font-body text-xs text-foreground/30 tabular-nums w-16 flex-shrink-0">{m.time}</span>
                <span className="text-base flex-shrink-0">{m.emoji}</span>
                <p className="font-display text-sm md:text-base italic text-foreground/75">{m.text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }}
            className="mt-8 font-display text-xl md:text-2xl italic text-glow-warm text-center"
            style={{ textShadow: "0 0 20px hsla(40,80%,65%,0.35)" }}>
            she wasn't even online. and still everywhere. 🌍
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
