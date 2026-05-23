import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const NOTIFS = [
  { app: "Memories", time: "just now", msg: "You have a new core memory ✨", icon: "🌟" },
  { app: "Reminders", time: "always", msg: "You are enough. Read it again.", icon: "💛" },
  { app: "From: Someone who cares", time: "every day", msg: "thinking of you, hope you're okay 🌙", icon: "💬" },
  { app: "Universe", time: "since forever", msg: "Erivan was placed here intentionally.", icon: "🌌" },
];

export const SceneLockScreen = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleNotifs, setVisibleNotifs] = useState<number[]>([]);
  const [showTime, setShowTime] = useState(false);

  // "Current time" — always shows something poetic
  const timeStr = "11:11";

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setShowTime(true), 1000),
      ...NOTIFS.map((_, i) =>
        setTimeout(() => setVisibleNotifs(p => [...p, i]), 2200 + i * 1800)
      ),
      setTimeout(() => setPhase(2), 2200 + NOTIFS.length * 1800 + 800),
      setTimeout(() => onComplete(), 2200 + NOTIFS.length * 1800 + 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="phone"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-[min(300px,80vw)] rounded-[2.5rem] overflow-hidden"
            style={{
              background: "linear-gradient(160deg, hsla(240, 35%, 10%, 1), hsla(260, 40%, 7%, 1))",
              border: "1px solid hsla(260, 30%, 25%, 0.5)",
              boxShadow: "0 30px 80px hsla(260, 50%, 5%, 0.7), 0 0 0 1px hsla(260,30%,30%,0.3)",
              aspectRatio: "9/19",
            }}
          >
            {/* Status bar */}
            <div className="flex justify-between items-center px-6 pt-4 pb-1">
              <span className="font-body text-[10px] text-foreground/40">{timeStr}</span>
              <div className="w-16 h-4 rounded-full bg-foreground/10 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-foreground/20" />
              </div>
              <span className="font-body text-[10px] text-foreground/40">🔋</span>
            </div>

            {/* Time display */}
            <div className="text-center pt-4 pb-2">
              <AnimatePresence>
                {showTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                  >
                    <p
                      className="font-display text-6xl font-light text-foreground/90"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      {timeStr}
                    </p>
                    <p className="font-body text-xs text-foreground/35 mt-1 tracking-widest uppercase">
                      make a wish ✦
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <div className="px-3 pt-2 space-y-2 flex-1">
              {NOTIFS.map((n, i) => (
                <AnimatePresence key={i}>
                  {visibleNotifs.includes(i) && (
                    <motion.div
                      initial={{ opacity: 0, y: -15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, type: "spring", stiffness: 200 }}
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-2xl"
                      style={{
                        background: "hsla(260, 25%, 16%, 0.85)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid hsla(260, 25%, 28%, 0.4)",
                      }}
                    >
                      <span className="text-xl mt-0.5">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                          <p className="font-body text-[10px] text-foreground/45 uppercase tracking-wide truncate">{n.app}</p>
                          <p className="font-body text-[9px] text-foreground/30 ml-2 flex-shrink-0">{n.time}</p>
                        </div>
                        <p className="font-body text-xs text-foreground/80 mt-0.5 leading-snug">{n.msg}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>

            {/* Swipe hint */}
            {visibleNotifs.length > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-center pb-4 pt-2 font-body text-[10px] text-foreground/25 tracking-widest"
              >
                swipe up to open heart
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* After lock screen */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              These notifications never turn off.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              You've got permanent delivery. 📱🌙
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
