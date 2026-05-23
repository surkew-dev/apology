import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const COLORS = [
  { label: "your laugh", h: 40, s: 90, l: 65, desc: "warm gold : it lights everything up" },
  { label: "your kindness", h: 160, s: 55, l: 58, desc: "soft green : steady, living, real" },
  { label: "your wit", h: 280, s: 65, l: 68, desc: "electric violet : sharp and surprising" },
  { label: "your heart", h: 350, s: 75, l: 65, desc: "deep rose : open, brave, gentle" },
  { label: "you, altogether", h: 220, s: 60, l: 70, desc: "something the sky hasn't named yet" },
];
 
export const SceneColorOfYou = ({ onComplete }: Props) => {
  const [current, setCurrent] = useState(-1);
  const [phase, setPhase] = useState(0);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...COLORS.map((_, i) => setTimeout(() => setCurrent(i), 1500 + i * 4500)),
      setTimeout(() => setPhase(2), 1500 + COLORS.length * 4500 + 1000),
      setTimeout(() => onComplete(), 1500 + COLORS.length * 4500 + 8000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  const activeColor = current >= 0 ? COLORS[current] : null;
 
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Full-screen color wash */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: activeColor
            ? `radial-gradient(ellipse at 50% 40%, hsla(${activeColor.h}, ${activeColor.s}%, ${activeColor.l}%, 0.18) 0%, hsla(${activeColor.h}, ${activeColor.s}%, ${activeColor.l}%, 0.04) 55%, transparent 75%)`
            : "transparent",
        }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />
 
      {/* Ink drop blobs */}
      {current >= 0 && (
        <motion.div
          key={`blob-${current}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 220,
            height: 220,
            background: `radial-gradient(circle, hsla(${COLORS[current].h}, ${COLORS[current].s}%, ${COLORS[current].l}%, 0.35), transparent 70%)`,
            filter: "blur(40px)",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.6, 1.2], opacity: [0, 0.7, 0.4] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      )}
 
      <div className="relative z-10 text-center px-8 max-w-md space-y-6">
        <AnimatePresence>
          {phase >= 1 && current < COLORS.length - 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-base md:text-xl text-foreground/40 italic"
            >
              If you were a colour palette…
            </motion.p>
          )}
        </AnimatePresence>
 
        <AnimatePresence mode="wait">
          {current >= 0 && current < COLORS.length && phase < 2 && (
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }}
              transition={{ duration: 1 }}
              className="space-y-3"
            >
              {/* Colour swatch */}
              <motion.div
                className="mx-auto rounded-full"
                style={{
                  width: 64,
                  height: 64,
                  background: `hsla(${COLORS[current].h}, ${COLORS[current].s}%, ${COLORS[current].l}%, 1)`,
                  boxShadow: `0 0 30px 10px hsla(${COLORS[current].h}, ${COLORS[current].s}%, ${COLORS[current].l}%, 0.4)`,
                }}
                animate={{ scale: [0.8, 1.05, 1] }}
                transition={{ duration: 0.8 }}
              />
              <p
                className="font-display text-2xl md:text-4xl italic"
                style={{
                  color: `hsla(${COLORS[current].h}, ${COLORS[current].s}%, ${COLORS[current].l + 5}%, 1)`,
                  textShadow: `0 0 25px hsla(${COLORS[current].h}, ${COLORS[current].s}%, ${COLORS[current].l}%, 0.5)`,
                }}
              >
                {COLORS[current].label}
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="font-display text-sm md:text-base text-foreground/55 italic"
              >
                {COLORS[current].desc}
              </motion.p>
            </motion.div>
          )}
 
          {phase >= 2 && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="space-y-4"
            >
              <p
                className="font-display text-2xl md:text-4xl text-foreground/90 italic"
                style={{ textShadow: "0 0 30px hsla(220, 60%, 70%, 0.4)" }}
              >
                You're every colour at once, Erivan.
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="font-display text-lg md:text-2xl text-foreground/55 italic"
              >
                A whole sky. 🎨
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};