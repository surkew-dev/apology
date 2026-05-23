import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const SIGNS = [
  { text: "OPEN", sub: "(my heart, for you)", hue: 320, flicker: false },
  { text: "YOU MATTER", sub: "neon lit, always on", hue: 280, flicker: true },
  { text: "Erivan ♡", sub: "est. the day we gonna met", hue: 40, flicker: false },
];

export const SceneNeonSign = ({ onComplete }: Props) => {
  const [signIdx, setSignIdx] = useState(0);
  const [flicker, setFlicker] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setSignIdx(1), 5000),
      setTimeout(() => setSignIdx(2), 10000),
      setTimeout(() => setPhase(2), 14500),
      setTimeout(() => onComplete(), 19000),
    ];

    // Random flickers
    const flickerTimer = setInterval(() => {
      if (Math.random() > 0.65) {
        setFlicker(true);
        setTimeout(() => setFlicker(false), 80 + Math.random() * 120);
      }
    }, 800);

    return () => { timers.forEach(clearTimeout); clearInterval(flickerTimer); };
  }, [onComplete]);

  const sign = SIGNS[signIdx];

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Dark brick-wall-ish background */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(160deg, hsla(260,25%,6%,1), hsla(240,30%,4%,1))" }}
      />

      {/* Glow on the "wall" behind sign */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        animate={{
          background: `radial-gradient(ellipse at center, hsla(${sign.hue}, 80%, 60%, 0.12), transparent 65%)`,
          opacity: flicker && sign.flicker ? 0.2 : 1,
        }}
        transition={{ duration: 0.8 }}
        style={{ width: "80vw", height: "60vw", maxWidth: 500, maxHeight: 300 }}
      />

      <AnimatePresence mode="wait">
        {phase >= 1 && phase < 2 && (
          <motion.div
            key={signIdx}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1 }}
            className="relative z-10 flex flex-col items-center gap-3 text-center px-8"
          >
            {/* Neon tube border */}
            <div
              className="px-8 py-5 rounded-lg relative"
              style={{
                border: `2px solid hsla(${sign.hue}, 90%, 65%, ${flicker && sign.flicker ? 0.2 : 0.7})`,
                boxShadow: flicker && sign.flicker
                  ? "none"
                  : `0 0 15px hsla(${sign.hue}, 90%, 65%, 0.5), 0 0 40px hsla(${sign.hue}, 90%, 65%, 0.2), inset 0 0 20px hsla(${sign.hue}, 90%, 65%, 0.05)`,
                transition: "all 0.05s",
              }}
            >
              <motion.p
                className="font-display font-semibold tracking-widest"
                style={{
                  fontSize: "clamp(2rem, 8vw, 3.5rem)",
                  color: `hsla(${sign.hue}, 90%, 72%, ${flicker && sign.flicker ? 0.15 : 1})`,
                  textShadow: flicker && sign.flicker
                    ? "none"
                    : `0 0 10px hsla(${sign.hue}, 90%, 70%, 0.8), 0 0 30px hsla(${sign.hue}, 90%, 65%, 0.5)`,
                  transition: "all 0.05s",
                }}
              >
                {sign.text}
              </motion.p>
            </div>

            {/* Sub label — like a handwritten tag */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="font-display text-sm md:text-base text-foreground/45 italic"
            >
              {sign.sub}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8 relative z-10"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.5)" }}>
              Some things should be lit up for everyone to see.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              You're one of them. 💡
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
