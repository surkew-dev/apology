import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const PHOTOS = [
  { emoji: "😂", caption: "that time we couldn't stop laughing", tilt: -6, x: -30, y: -20, hue: 40 },
  { emoji: "🌙", caption: "late night everything", tilt: 4, x: 35, y: -35, hue: 220 },
  { emoji: "🤝", caption: "first time I knew you were different", tilt: -3, x: -40, y: 30, hue: 320 },
  { emoji: "🫂", caption: "you showing up when it mattered", tilt: 7, x: 30, y: 25, hue: 280 },
  { emoji: "✨", caption: "every random moment", tilt: -2, x: 0, y: 5, hue: 350 },
];

export const ScenePolaroids = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      ...PHOTOS.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 600 + i * 1800)
      ),
      setTimeout(() => setPhase(1), 600 + PHOTOS.length * 1800 + 800),
      setTimeout(() => onComplete(), 600 + PHOTOS.length * 1800 + 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Scattered polaroids */}
      <div className="relative" style={{ width: 320, height: 320 }}>
        {PHOTOS.map((photo, i) => (
          <AnimatePresence key={i}>
            {visible.includes(i) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.3, rotate: photo.tilt - 15, y: -80 }}
                animate={{ opacity: 1, scale: 1, rotate: photo.tilt, y: photo.y, x: photo.x }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.05 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ zIndex: i }}
              >
                {/* Polaroid frame */}
                <div
                  className="rounded-sm flex flex-col items-center"
                  style={{
                    background: "hsla(40, 20%, 94%, 0.96)",
                    padding: "10px 10px 28px 10px",
                    boxShadow: "0 8px 25px hsla(0,0%,0%,0.35), 0 2px 6px hsla(0,0%,0%,0.2)",
                    width: 110,
                  }}
                >
                  {/* Photo area */}
                  <div
                    className="w-full flex items-center justify-center rounded-sm"
                    style={{
                      height: 90,
                      background: `linear-gradient(135deg, hsla(${photo.hue}, 40%, 20%, 0.9), hsla(${photo.hue + 30}, 35%, 15%, 0.9))`,
                    }}
                  >
                    <span className="text-4xl">{photo.emoji}</span>
                  </div>
                  {/* Caption */}
                  <p
                    className="text-center mt-2 leading-tight"
                    style={{
                      fontFamily: "'Quicksand', sans-serif",
                      fontSize: "0.55rem",
                      color: "hsla(0,0%,20%,0.75)",
                      maxWidth: 88,
                    }}
                  >
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      {/* Final message */}
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8 }}
            className="absolute bottom-[10%] left-0 right-0 text-center px-8"
          >
            <p
              className="font-display text-xl md:text-3xl text-glow-warm italic"
              style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
            >
              Every memory with you is worth keeping. 📸
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
