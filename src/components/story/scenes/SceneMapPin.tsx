import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
 
interface Props { onComplete: () => void; }
 
const PINS = [
  { label: "where we first talked", emoji: "💬", x: 28, y: 42 },
  { label: "where I first thought: wow", emoji: "✨", x: 65, y: 28 },
  { label: "where I laughed too hard", emoji: "😂", x: 45, y: 60 },
  { label: "where I realised you're special", emoji: "💛", x: 72, y: 62 },
  { label: "everywhere you go", emoji: "📍", x: 50, y: 44, special: true },
];
 
export const SceneMapPin = ({ onComplete }: Props) => {
  const [visiblePins, setVisiblePins] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);
  const [activePin, setActivePin] = useState<number | null>(null);
 
  const gridLines = useMemo(() => ({
    h: Array.from({ length: 8 }, (_, i) => (i + 1) * 12.5),
    v: Array.from({ length: 10 }, (_, i) => (i + 1) * 10),
  }), []);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...PINS.map((_, i) =>
        setTimeout(() => setVisiblePins(p => [...p, i]), 1500 + i * 2800)
      ),
      setTimeout(() => setPhase(2),    1500 + PINS.length * 2800 + 3000),
      setTimeout(() => onComplete(),   1500 + PINS.length * 2800 + 10000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 relative">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="map"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-sm space-y-3"
          >
            <p className="font-display text-lg md:text-2xl text-foreground/65 italic text-center">
              A map of important places.
            </p>
 
            {/* Map container */}
            <div
              className="relative rounded-xl overflow-hidden"
              style={{
                aspectRatio: "4/3",
                background: "hsla(210, 30%, 14%, 1)",
                border: "1px solid hsla(210, 30%, 25%, 0.5)",
                boxShadow: "0 10px 40px hsla(0,0%,0%,0.3)",
              }}
            >
              {/* Grid lines */}
              {gridLines.h.map((y, i) => (
                <div key={`h${i}`} className="absolute left-0 right-0"
                  style={{ top: `${y}%`, height: 1, background: "hsla(210, 30%, 35%, 0.15)" }} />
              ))}
              {gridLines.v.map((x, i) => (
                <div key={`v${i}`} className="absolute top-0 bottom-0"
                  style={{ left: `${x}%`, width: 1, background: "hsla(210, 30%, 35%, 0.15)" }} />
              ))}
 
              {/* Subtle terrain */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  background: "radial-gradient(ellipse at 35% 55%, hsla(140,40%,30%,0.4), transparent 40%), radial-gradient(ellipse at 70% 35%, hsla(200,50%,25%,0.3), transparent 35%)",
                }} />
 
              {/* Pins */}
              {PINS.map((pin, i) => (
                <AnimatePresence key={i}>
                  {visiblePins.includes(i) && (
                    <motion.div
                      className="absolute -translate-x-1/2 cursor-pointer"
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      initial={{ y: -30, opacity: 0, scale: 0 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      onClick={e => { e.stopPropagation(); setActivePin(activePin === i ? null : i); }}
                    >
                      {/* Pin drop shadow */}
                      <motion.div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
                        style={{ width: 12, height: 4, background: "hsla(0,0%,0%,0.3)", filter: "blur(2px)" }}
                        animate={{ scaleX: [1, 0.8, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      />
                      <motion.span
                        className="text-2xl block"
                        animate={pin.special
                          ? { scale: [1, 1.2, 1], y: [0, -4, 0] }
                          : { y: [0, -3, 0] }
                        }
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        style={pin.special ? { filter: "drop-shadow(0 0 8px hsla(40,90%,70%,0.7))" } : {}}
                      >
                        {pin.emoji}
                      </motion.span>
 
                      {/* Tooltip */}
                      <AnimatePresence>
                        {activePin === i && (
                          <motion.div
                            initial={{ opacity: 0, y: 4, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg whitespace-nowrap z-20"
                            style={{
                              background: "hsla(260, 30%, 12%, 0.95)",
                              border: "1px solid hsla(320, 50%, 50%, 0.3)",
                              boxShadow: "0 4px 15px hsla(0,0%,0%,0.3)",
                            }}
                          >
                            <p className="font-display text-xs text-foreground/85 italic">{pin.label}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>
 
            {visiblePins.length > 0 && visiblePins.length < PINS.length && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}
                className="font-body text-xs text-center text-muted-foreground italic">
                tap a pin to see the memory
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
 
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute text-center space-y-4 px-8"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}>
              Wherever you are is my favourite place.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              No coordinates needed. 🗺️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
 