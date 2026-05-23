import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const EQUATIONS = [
  { left: "you + any room", result: "instantly better" },
  { left: "one text from you", result: "day saved" },
  { left: "your laugh × me", result: "can't stop smiling" },
  { left: "world ÷ Erivan", result: "doesn't compute" },
  { left: "my feelings", result: "too big for math" },
];
 
export const SceneChalkboard = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [erased, setErased] = useState(false);
  const [finalText, setFinalText] = useState(false);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...EQUATIONS.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1200 + i * 1800)
      ),
      setTimeout(() => setErased(true),   1200 + EQUATIONS.length * 1800 + 1500),
      setTimeout(() => setFinalText(true), 1200 + EQUATIONS.length * 1800 + 3200),
      setTimeout(() => onComplete(),       1200 + EQUATIONS.length * 1800 + 9000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="flex items-center justify-center h-full w-full px-6 relative">
 
      <AnimatePresence>
        {phase >= 1 && !finalText && (
          <motion.div
            key="board"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-md rounded-lg p-6 space-y-4 relative"
            style={{
              background: "hsla(160, 25%, 12%, 1)",
              border: "8px solid hsla(30, 40%, 25%, 0.8)",
              boxShadow: "0 8px 40px hsla(0,0%,0%,0.4), inset 0 0 60px hsla(160,30%,8%,0.5)",
            }}
          >
            {/* Chalk dust */}
            <div
              className="absolute top-2 right-3 w-8 h-3 rounded-full opacity-20"
              style={{ background: "hsla(40,30%,85%,0.5)", filter: "blur(4px)" }}
            />
 
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              className="font-body text-xs uppercase tracking-[0.3em] text-center mb-2"
              style={{ color: "hsla(160,20%,70%,0.6)" }}
            >
              theorem: Erivan
            </motion.p>
 
            {EQUATIONS.map((eq, i) => (
              <AnimatePresence key={i}>
                {visible.includes(i) && !erased && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, filter: "blur(4px)" }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-2 flex-wrap"
                  >
                    <span
                      className="font-display text-sm md:text-base italic"
                      style={{ color: "hsla(160,30%,75%,0.85)" }}
                    >
                      {eq.left}
                    </span>
                    <span style={{ color: "hsla(160,20%,55%,0.7)" }}>=</span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="font-display text-sm md:text-base font-semibold"
                      style={{ color: "hsla(40,80%,75%,0.95)", textShadow: "0 0 8px hsla(40,80%,70%,0.3)" }}
                    >
                      {eq.result}
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
 
            {/* Erasing animation */}
            {erased && (
              <motion.div
                className="absolute inset-0 rounded-sm"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ background: "hsla(160, 25%, 12%, 0.95)" }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
 
      <AnimatePresence>
        {finalText && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}
            >
              Some things can't be calculated.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              You just feel them. 🖊️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
 
    </div>
  );
};
 