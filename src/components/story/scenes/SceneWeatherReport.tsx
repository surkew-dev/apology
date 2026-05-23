import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const FORECAST = [
  { day: "Before you", icon: "🌧️", high: "low", feeling: "overcast, heavy", hue: 220 },
  { day: "The day we met", icon: "⛅", high: "rising", feeling: "clearing, lighter", hue: 40 },
  { day: "Any day with you", icon: "☀️", high: "∞°", feeling: "warm, golden, perfect", hue: 40 },
  { day: "Every day after", icon: "🌤️", high: "still warm", feeling: "you're in the forecast", hue: 320 },
];

export const SceneWeatherReport = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleDays, setVisibleDays] = useState<number[]>([]);
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...FORECAST.map((_, i) =>
        setTimeout(() => setVisibleDays(p => [...p, i]), 1500 + i * 2000)
      ),
      setTimeout(() => setShowFinal(true), 1500 + FORECAST.length * 2000 + 800),
      setTimeout(() => onComplete(), 1500 + FORECAST.length * 2000 + 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6">
      <AnimatePresence>
        {phase >= 1 && !showFinal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-sm space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-1 pb-2">
              <div>
                <p className="font-body text-xs uppercase tracking-[0.25em] text-muted-foreground">emotional forecast</p>
                <p className="font-display text-xl text-foreground/80 italic">My life - extended outlook</p>
              </div>
              <span className="text-3xl">📡</span>
            </div>

            {/* Forecast cards */}
            {FORECAST.map((day, i) => (
              <AnimatePresence key={i}>
                {visibleDays.includes(i) && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl"
                    style={{
                      background: `hsla(${day.hue}, 40%, 18%, 0.35)`,
                      border: `1px solid hsla(${day.hue}, 40%, 40%, 0.2)`,
                    }}
                  >
                    <motion.span
                      className="text-3xl flex-shrink-0"
                      animate={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    >
                      {day.icon}
                    </motion.span>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wide">{day.day}</p>
                      <p className="font-display text-sm md:text-base text-foreground/85 italic">{day.feeling}</p>
                    </div>
                    <p className="font-display text-sm font-semibold flex-shrink-0"
                      style={{ color: `hsla(${day.hue}, 70%, 68%, 0.9)` }}>
                      {day.high}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFinal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}>
              You changed my whole climate, Erivan.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              Forecast: warm, always. ☀️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
