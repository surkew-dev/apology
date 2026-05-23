import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const NOTES = [
  {
    text: "don't forget how far you've come 💛",
    color: "hsla(48, 90%, 68%, 1)",
    bg: "hsla(48, 80%, 18%, 0.55)",
    border: "hsla(48, 80%, 50%, 0.25)",
    tilt: -2,
  },
  {
    text: "your laugh is contagious btw 😂",
    color: "hsla(320, 70%, 72%, 1)",
    bg: "hsla(320, 60%, 18%, 0.55)",
    border: "hsla(320, 60%, 50%, 0.25)",
    tilt: 1.5,
  },
  {
    text: "you're allowed to rest 🌙",
    color: "hsla(220, 70%, 72%, 1)",
    bg: "hsla(220, 60%, 16%, 0.55)",
    border: "hsla(220, 60%, 50%, 0.25)",
    tilt: -1,
  },
  {
    text: "someone is proud of you today 🌟",
    color: "hsla(160, 60%, 65%, 1)",
    bg: "hsla(160, 55%, 14%, 0.55)",
    border: "hsla(160, 55%, 45%, 0.25)",
    tilt: 2,
  },
  {
    text: "still think about that thing you said. still smiling. 😌",
    color: "hsla(350, 65%, 70%, 1)",
    bg: "hsla(350, 55%, 16%, 0.55)",
    border: "hsla(350, 55%, 48%, 0.25)",
    tilt: -1.5,
  },
];
 
export const SceneStickyNotes = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      ...NOTES.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 900 + i * 1800)
      ),
      setTimeout(() => setPhase(2), 900 + NOTES.length * 1800 + 2000),
      setTimeout(() => onComplete(), 900 + NOTES.length * 1800 + 8000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-5 relative">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="notes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-sm grid grid-cols-2 gap-3"
          >
            {NOTES.map((note, i) => (
              <AnimatePresence key={i}>
                {visible.includes(i) && (
                  <motion.div
                    initial={{ opacity: 0, y: -16, scale: 0.92 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotate: note.tilt,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 180,
                      damping: 20,
                      opacity: { duration: 0.4 },
                    }}
                    className={`relative px-4 py-4 rounded-md${i === 4 ? " col-span-2" : ""}`}
                    style={{
                      background: note.bg,
                      border: `1px solid ${note.border}`,
                      boxShadow: `0 4px 18px hsla(0,0%,0%,0.3), 0 1px 3px hsla(0,0%,0%,0.2)`,
                      transformOrigin: "top center",
                    }}
                  >
                    {/* Pin dot */}
                    <div
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
                      style={{
                        background: note.color,
                        boxShadow: `0 0 6px ${note.color}`,
                        opacity: 0.85,
                      }}
                    />
                    <p
                      className="font-display text-sm md:text-base italic leading-relaxed text-center pt-1"
                      style={{ color: note.color }}
                    >
                      {note.text}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
 
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350,60%,72%,0.4)" }}
            >
              Left where you'll find them.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              All of them true. All of them for you. 🗒️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};