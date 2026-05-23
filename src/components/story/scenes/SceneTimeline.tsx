import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const EVENTS = [
  { time: "before", label: "Before I knew you", icon: "🌑", desc: "quieter. smaller. less." },
  { time: "the day we gonna met", label: "The day we gonna met", icon: "💫", desc: "something shifted." },
  { time: "the first laugh", label: "First real laugh together", icon: "😂", desc: "I knew then." },
  { time: "now", label: "Now", icon: "🌟", desc: "grateful. every. day." },
  { time: "someday", label: "Someday", icon: "🌅", desc: "more stories to write." },
];

export const SceneTimeline = ({ onComplete }: Props) => {
  const [visibleEvents, setVisibleEvents] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...EVENTS.map((_, i) =>
        setTimeout(() => {
          setVisibleEvents(p => [...p, i]);
          setLineProgress(((i + 1) / EVENTS.length) * 100);
        }, 1200 + i * 2000)
      ),
      setTimeout(() => setPhase(2), 1200 + EVENTS.length * 2000 + 1000),
      setTimeout(() => onComplete(), 1200 + EVENTS.length * 2000 + 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1.2 }}
            className="font-display text-base md:text-xl text-foreground/40 italic mb-8 text-center tracking-widest uppercase"
          >
            our timeline
          </motion.p>
        )}
      </AnimatePresence>

      <div className="relative w-full max-w-md">
        {/* Vertical line */}
        <div className="absolute left-[28px] top-0 bottom-0 w-px bg-foreground/10" />
        <motion.div
          className="absolute left-[28px] top-0 w-px origin-top"
          style={{ background: "linear-gradient(180deg, hsla(320,70%,70%,0.5), hsla(40,90%,70%,0.4))" }}
          animate={{ height: `${lineProgress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Events */}
        <div className="space-y-6 relative z-10">
          {EVENTS.map((event, i) => (
            <AnimatePresence key={i}>
              {visibleEvents.includes(i) && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="flex items-start gap-5"
                >
                  {/* Node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 300, delay: 0.1 }}
                    className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                    style={{
                      background: i === 3
                        ? "radial-gradient(circle, hsla(320, 60%, 40%, 0.5), hsla(280, 50%, 30%, 0.3))"
                        : "hsla(260, 30%, 20%, 0.6)",
                      border: i === 3
                        ? "1px solid hsla(320, 60%, 60%, 0.5)"
                        : "1px solid hsla(260, 30%, 35%, 0.4)",
                      boxShadow: i === 3 ? "0 0 20px hsla(320, 60%, 60%, 0.2)" : "none",
                    }}
                  >
                    {event.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="pt-2 space-y-1">
                    <p
                      className="font-body text-xs uppercase tracking-widest"
                      style={{
                        color: i === 3
                          ? "hsla(320, 70%, 70%, 0.9)"
                          : "hsla(260, 15%, 55%, 0.7)",
                      }}
                    >
                      {event.time}
                    </p>
                    <p className="font-display text-lg md:text-xl text-foreground/85 italic">
                      {event.label}
                    </p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 1 }}
                      className="font-display text-sm md:text-base text-foreground/45 italic"
                    >
                      {event.desc}
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 font-display text-xl md:text-3xl text-glow-pink italic text-center"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.4)" }}
          >
            My favourite chapter is still being written. 📖
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
