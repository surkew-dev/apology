import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneBottleMessage = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [unrolled, setUnrolled] = useState(false);
  const [lineIdx, setLineIdx] = useState(-1);

  const waves = useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    id: i, delay: i * 0.6, duration: 4 + i * 0.8, y: 55 + i * 8,
    opacity: 0.04 + i * 0.025,
  })), []);

  const MESSAGE_LINES = [
    "If you're reading this,",
    "it means it found you.",
    "Like it was always meant to.",
    "",
    "You are loved.",
    "You are remembered.",
    "You are the reason someone",
    "has a favourite memory.",
    "",
    "Don't forget that.",
    "— someone who means it 💛",
  ];

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),   // bottle appears
      setTimeout(() => setUnrolled(true), 3500), // paper unrolls
      setTimeout(() => setPhase(2), 4200),  // start showing lines
    ];

    MESSAGE_LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setLineIdx(i), 4800 + i * 700));
    });

    timers.push(setTimeout(() => setPhase(3), 4800 + MESSAGE_LINES.length * 700 + 800));
    timers.push(setTimeout(() => onComplete(), 4800 + MESSAGE_LINES.length * 700 + 5500));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Ocean background */}
      <div className="absolute inset-0"
        className="bg-background"
      />

      {/* Wave layers */}
      {waves.map(w => (
        <motion.div
          key={w.id}
          className="absolute left-0 right-0 rounded-[50%]"
          style={{
            top: `${w.y}%`,
            height: "120px",
            background: `hsla(210, 60%, 40%, ${w.opacity})`,
            filter: "blur(8px)",
          }}
          animate={{ x: ["-5%", "5%", "-5%"] }}
          transition={{ duration: w.duration, delay: w.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Floating stars on water */}
      {Array.from({ length: 12 }, (_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full bg-white"
          style={{
            width: 1 + Math.random() * 2, height: 1 + Math.random() * 2,
            left: `${5 + Math.random() * 90}%`,
            top: `${5 + Math.random() * 45}%`,
          }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2 + Math.random() * 3, delay: Math.random() * 3, repeat: Infinity }}
        />
      ))}

      {/* Bottle */}
      <AnimatePresence>
        {phase >= 1 && !unrolled && (
          <motion.div
            key="bottle"
            initial={{ opacity: 0, y: 60, rotate: -15 }}
            animate={{ opacity: 1, y: [0, -8, 0], rotate: [-15, -10, -15] }}
            exit={{ opacity: 0, y: -30, scale: 0.8 }}
            transition={{
              opacity: { duration: 1 },
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-7xl md:text-8xl" style={{ filter: "drop-shadow(0 0 20px hsla(210,60%,50%,0.3))" }}>
              🍾
            </span>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="font-body text-xs text-muted-foreground tracking-widest"
            >
              washed ashore, just for you
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unrolled message */}
      <AnimatePresence>
        {unrolled && phase >= 2 && phase < 3 && (
          <motion.div
            key="message"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 w-full max-w-xs mx-auto"
            style={{ transformOrigin: "top" }}
          >
            {/* Scroll paper */}
            <div
              className="rounded-md px-6 py-5 space-y-1"
              style={{
                background: "hsla(45, 30%, 91%, 0.97)",
                boxShadow: "0 8px 30px hsla(0,0%,0%,0.3)",
              }}
            >
              {MESSAGE_LINES.slice(0, lineIdx + 1).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={`font-display leading-relaxed ${
                    line === ""
                      ? "h-2"
                      : i === MESSAGE_LINES.length - 1
                        ? "text-right text-sm italic"
                        : i >= 4 && i <= 7
                          ? "text-base md:text-lg font-semibold"
                          : "text-sm md:text-base italic"
                  }`}
                  style={{
                    color: i >= 4 && i <= 7
                      ? "hsla(320, 45%, 35%, 0.95)"
                      : "hsla(30, 25%, 22%, 0.85)",
                  }}
                >
                  {line || "\u00A0"}
                </motion.p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8 relative z-10"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              The ocean knew where to send this.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              Straight to you. 🌊
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
