import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneHealingIsNotLinear = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [drawProgress, setDrawProgress] = useState(0);

  // A wobbly, non-linear path going generally upward
  const pathD = "M 10 85 C 20 80, 15 60, 30 65 C 45 70, 40 45, 55 50 C 65 55, 58 30, 72 35 C 82 40, 78 20, 90 22";

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];

    // Draw the path over 5 seconds
    let start: number;
    const draw = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 5000, 1);
      setDrawProgress(p);
      if (p < 1) requestAnimationFrame(draw);
    };
    const rafId = setTimeout(() => requestAnimationFrame(draw), 1200);

    timers.push(setTimeout(() => setPhase(2), 7000));
    timers.push(setTimeout(() => setPhase(3), 11000));
    timers.push(setTimeout(() => onComplete(), 16000));

    return () => { timers.forEach(clearTimeout); };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 gap-6">
      <AnimatePresence>
        {phase >= 1 && phase < 3 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: 1 }}
            className="w-full max-w-md space-y-4"
          >
            <p className="font-display text-xl md:text-3xl text-foreground/70 italic text-center">
              Healing isn't a straight line.
            </p>

            {/* Graph */}
            <div className="relative w-full rounded-xl overflow-hidden"
              style={{ background: "hsla(260,25%,11%,0.9)", border: "1px solid hsla(260,25%,22%,0.4)", aspectRatio: "2/1" }}>

              {/* Grid */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {[25,50,75].map(y => (
                  <line key={y} x1="0" y1={y} x2="100" y2={y}
                    stroke="hsla(260,20%,30%,0.3)" strokeWidth="0.5" strokeDasharray="2 3" />
                ))}
                {[25,50,75].map(x => (
                  <line key={x} x1={x} y1="0" x2={x} y2="100"
                    stroke="hsla(260,20%,30%,0.3)" strokeWidth="0.5" strokeDasharray="2 3" />
                ))}
              </svg>

              {/* Axis labels */}
              <div className="absolute bottom-2 left-2 font-body text-[9px] text-muted-foreground/40">time →</div>
              <div className="absolute top-2 left-2 font-body text-[9px] text-muted-foreground/40">↑ okay-ness</div>

              {/* The wobbly path */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="hsla(320,70%,65%,0.8)" />
                    <stop offset="50%" stopColor="hsla(280,65%,65%,0.8)" />
                    <stop offset="100%" stopColor="hsla(160,60%,60%,0.9)" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="url(#lineGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: drawProgress }}
                  style={{ filter: "drop-shadow(0 0 4px hsla(320,70%,65%,0.4))" }}
                />
                {/* Moving dot */}
                {drawProgress > 0.05 && (
                  <motion.circle
                    r="3"
                    fill="hsla(160,60%,65%,1)"
                    style={{ filter: "drop-shadow(0 0 4px hsla(160,60%,60%,0.8))" }}
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}
              </svg>

              {/* Annotations that appear */}
              <AnimatePresence>
                {drawProgress > 0.25 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.55 }}
                    className="absolute font-body text-[9px] italic text-foreground/50"
                    style={{ left: "22%", top: "58%" }}>
                    bad day
                  </motion.p>
                )}
                {drawProgress > 0.55 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.55 }}
                    className="absolute font-body text-[9px] italic text-foreground/50"
                    style={{ left: "48%", top: "42%" }}>
                    better
                  </motion.p>
                )}
                {drawProgress > 0.85 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.9 }}
                    className="absolute font-body text-[9px] italic"
                    style={{ left: "76%", top: "16%", color: "hsla(160,60%,65%,0.9)" }}>
                    still going ↑
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {phase >= 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.8, y: 0 }}
                  transition={{ duration: 1.5 }}
                  className="font-display text-base md:text-xl text-foreground/70 italic text-center">
                  The dips don't cancel the progress.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              You're not behind. You're exactly where you are.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              And that's enough. 🌱
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
