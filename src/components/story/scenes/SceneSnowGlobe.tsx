import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneSnowGlobe = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [shaken, setShaken] = useState(false);
  const [settling, setSettling] = useState(false);

  const snowflakes = useMemo(() => Array.from({ length: 35 }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 4,
    drift: -20 + Math.random() * 40,
  })), []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),     // globe appears
      setTimeout(() => setShaken(true), 3000), // shake
      setTimeout(() => setSettling(true), 4500),
      setTimeout(() => setPhase(2), 7500),
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="globe"
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="font-display text-base md:text-xl text-foreground/50 italic"
            >
              I keep this memory safe.
            </motion.p>

            {/* Globe */}
            <motion.div
              animate={shaken && !settling ? {
                rotate: [-5, 5, -8, 8, -4, 4, 0],
                x: [-8, 8, -6, 6, -3, 3, 0],
              } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
              style={{ width: 200, height: 200 }}
            >
              {/* Globe sphere */}
              <div
                className="absolute inset-0 rounded-full overflow-hidden"
                style={{
                  background: "radial-gradient(circle at 35% 30%, hsla(220,50%,30%,0.9), hsla(230,60%,15%,1))",
                  boxShadow: "0 0 0 3px hsla(220,30%,35%,0.4), 0 10px 40px hsla(220,50%,10%,0.6), inset 0 0 40px hsla(220,60%,10%,0.4)",
                }}
              >
                {/* Highlight */}
                <div className="absolute top-4 left-8 w-12 h-8 rounded-full opacity-20"
                  style={{ background: "radial-gradient(circle, white, transparent)" }} />

                {/* Scene inside */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                  <span className="text-3xl" style={{ filter: "drop-shadow(0 0 6px hsla(320,80%,75%,0.5))" }}>🌟</span>
                  <span className="font-display text-xs italic text-center"
                    style={{ color: "hsla(40,80%,80%,0.9)", textShadow: "0 0 8px hsla(40,80%,70%,0.5)" }}>
                    Erivan
                  </span>
                </div>

                {/* Snow particles */}
                {snowflakes.map(s => (
                  <motion.div
                    key={s.id}
                    className="absolute rounded-full bg-white"
                    style={{
                      width: s.size, height: s.size,
                      left: `${s.x}%`,
                      top: shaken ? "-10%" : `${30 + Math.random() * 40}%`,
                    }}
                    animate={shaken ? {
                      y: ["0%", "110%"],
                      x: [0, s.drift],
                      opacity: [0, 0.7, 0.7, 0],
                    } : {
                      opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={shaken ? {
                      duration: s.duration,
                      delay: s.delay * 0.3,
                      ease: "linear",
                      repeat: settling ? 0 : Infinity,
                    } : {
                      duration: 2 + s.delay,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </div>

              {/* Base */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-b-full"
                style={{
                  width: 160,
                  height: 40,
                  background: "linear-gradient(180deg, hsla(30,40%,25%,1), hsla(30,40%,18%,1))",
                  boxShadow: "0 4px 15px hsla(0,0%,0%,0.3)",
                }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: settling ? 0.6 : 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-sm md:text-base text-foreground/55 italic text-center"
            >
              Every memory with you, perfectly preserved. ❄️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-blue italic"
              style={{ textShadow: "0 0 30px hsla(220,80%,75%,0.4)" }}>
              Some things you keep forever.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }} className="font-display text-lg text-foreground/55 italic">
              You're one of them. 🌨️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
