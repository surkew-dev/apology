import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const unseen = [
  "The way your energy changes a room.",
  "How people look for you when you're not there.",
  "The warmth you give without even trying.",
  "How rare it is, someone like you.",
];
 
export const SceneThingsYouDontSee = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [current, setCurrent] = useState(0);
 
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      ...unseen.map((_, i) =>
        setTimeout(() => setCurrent(i), 1500 + i * 3800)
      ),
      setTimeout(() => setPhase(2), 1500 + unseen.length * 3800 + 800),
      setTimeout(() => onComplete(), 1500 + unseen.length * 3800 + 7000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="relative flex items-center justify-center h-full w-full px-8 overflow-hidden">
 
      {/* Mirror frame — sits behind everything, centered on the text area */}
      {phase >= 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute pointer-events-none"
          style={{
            width: "min(320px, 82vw)",
            height: "min(380px, 70vh)",
            borderRadius: "50% 50% 48% 48% / 8% 8% 6% 6%",
            background: "linear-gradient(170deg, hsla(220,30%,35%,0.07) 0%, hsla(260,25%,30%,0.04) 50%, hsla(220,30%,35%,0.07) 100%)",
            border: "1px solid hsla(220, 30%, 65%, 0.14)",
            boxShadow: `
              inset 0 0 60px hsla(220, 40%, 60%, 0.05),
              inset 0 -20px 40px hsla(260, 30%, 40%, 0.04),
              0 0 80px hsla(220, 30%, 50%, 0.06)
            `,
          }}
        >
          {/* Mirror glare streak */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: [0, 0.35, 0], x: 60 }}
            transition={{ delay: 1, duration: 2.5, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "12%",
              left: "15%",
              width: "18%",
              height: "55%",
              borderRadius: "50%",
              background: "linear-gradient(160deg, hsla(220, 60%, 90%, 0.18), transparent)",
              filter: "blur(8px)",
              transform: "rotate(-15deg)",
            }}
          />
        </motion.div>
      )}
 
      {/* Content */}
      <div className="relative z-10 text-center space-y-6 max-w-sm">
        <AnimatePresence>
          {phase >= 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ duration: 1.2 }}
              className="font-display text-base md:text-xl text-foreground/40 italic"
            >
              Things you never see when you look in the mirror…
            </motion.p>
          )}
        </AnimatePresence>
 
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
              transition={{ duration: 1.2 }}
              className="font-display text-2xl md:text-4xl text-foreground/90 italic leading-relaxed"
            >
              {unseen[current]}
            </motion.p>
          )}
 
          {phase >= 2 && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="space-y-3"
            >
              <p
                className="font-display text-2xl md:text-4xl text-glow-warm italic"
                style={{ textShadow: "0 0 30px hsla(350, 60%, 72%, 0.45)" }}
              >
                I see it though.
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1.5 }}
                className="font-display text-lg md:text-2xl text-glow-pink italic"
              >
                Every single time. 🪞✨
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
 