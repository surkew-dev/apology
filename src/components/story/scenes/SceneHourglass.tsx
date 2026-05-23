import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneHourglass = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [sandLevel, setSandLevel] = useState(100); // top bulb %
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];

    // Sand flows down over 6s
    let start: number;
    const flow = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const pct = Math.max(0, 100 - (elapsed / 6000) * 100);
      setSandLevel(pct);
      if (pct > 0) requestAnimationFrame(flow);
      else {
        setTimeout(() => setFlipped(true), 600);
        setTimeout(() => setPhase(2), 1200);
      }
    };
    const rafId = requestAnimationFrame(flow);

    timers.push(setTimeout(() => onComplete(), 14000));
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(rafId); };
  }, [onComplete]);

  const sandColor = "hsla(320, 60%, 65%, 0.85)";

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 gap-6">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center gap-5"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic text-center"
            >
              Time passes. But some things don't fade.
            </motion.p>

            {/* Hourglass SVG */}
            <motion.div
              animate={flipped ? { rotate: 180 } : {}}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <svg width="100" height="180" viewBox="0 0 100 180">
                {/* Frame */}
                <rect x="15" y="5" width="70" height="8" rx="4"
                  fill="hsla(260,25%,30%,0.8)" />
                <rect x="15" y="167" width="70" height="8" rx="4"
                  fill="hsla(260,25%,30%,0.8)" />
                <line x1="20" y1="13" x2="80" y2="13" stroke="hsla(260,25%,35%,0.5)" strokeWidth="1" />
                <line x1="20" y1="167" x2="80" y2="167" stroke="hsla(260,25%,35%,0.5)" strokeWidth="1" />

                {/* Top bulb outline */}
                <path d="M18 13 Q18 85 50 90 Q82 85 82 13 Z"
                  fill="hsla(260,25%,14%,0.9)"
                  stroke="hsla(260,25%,30%,0.6)"
                  strokeWidth="1.5" />

                {/* Sand in top bulb — clips from bottom */}
                <clipPath id="topClip">
                  <path d="M18 13 Q18 85 50 90 Q82 85 82 13 Z" />
                </clipPath>
                <rect
                  x="18" y={13 + (1 - sandLevel / 100) * 77}
                  width="64" height={sandLevel * 0.77}
                  fill={sandColor}
                  clipPath="url(#topClip)"
                  style={{ filter: "blur(1px)" }}
                />

                {/* Narrow neck */}
                <path d="M50 90 L44 100 L56 100 Z"
                  fill={sandLevel < 5 ? sandColor : "none"}
                  opacity={sandLevel < 5 ? 1 : 0} />

                {/* Falling sand stream */}
                {sandLevel > 2 && sandLevel < 98 && (
                  <motion.rect
                    x="48.5" y="90" width="3"
                    height={sandLevel > 50 ? 15 : 10}
                    fill={sandColor}
                    animate={{ opacity: [0.8, 0.4, 0.8], y: [0, 3, 0] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                    style={{ filter: "blur(0.5px)" }}
                  />
                )}

                {/* Bottom bulb outline */}
                <path d="M18 167 Q18 95 50 90 Q82 95 82 167 Z"
                  fill="hsla(260,25%,14%,0.9)"
                  stroke="hsla(260,25%,30%,0.6)"
                  strokeWidth="1.5" />

                {/* Sand in bottom bulb */}
                <clipPath id="bottomClip">
                  <path d="M18 167 Q18 95 50 90 Q82 95 82 167 Z" />
                </clipPath>
                <rect
                  x="18" y={167 - (1 - sandLevel / 100) * 77}
                  width="64" height={(1 - sandLevel / 100) * 77}
                  fill={sandColor}
                  clipPath="url(#bottomClip)"
                  style={{ filter: "blur(1px)" }}
                />
              </svg>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: sandLevel < 10 ? 0.7 : 0 }}
              transition={{ duration: 1 }}
              className="font-display text-base md:text-xl text-foreground/65 italic text-center"
            >
              Time's up. Now flip it and start again. ⏳
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              With you, I'd restart every hour.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }} className="font-display text-lg text-foreground/55 italic">
              Every single one. ⌛
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
