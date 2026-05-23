import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const beats = ["Every.", "Single.", "Beat.", "Is.", "For.", "You. 💗"];

export const SceneHeartbeatSync = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [beatIndex, setBeatIndex] = useState(-1);
  const [pulseScale, setPulseScale] = useState(1);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase(1), 500));

    // Each beat syncs with a "heartbeat" pulse
    beats.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setBeatIndex(i);
        setPulseScale(1.15);
        setTimeout(() => setPulseScale(1), 200);
      }, 2000 + i * 900));
    });

    timers.push(setTimeout(() => setPhase(2), 2000 + beats.length * 900 + 800));
    timers.push(setTimeout(() => onComplete(), 2000 + beats.length * 900 + 3500));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Pulsing background rings */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-glow-pink/20"
          style={{ width: 150 + i * 120, height: 150 + i * 120 }}
          animate={{
            scale: [1, pulseScale, 1],
            opacity: [0.1 + i * 0.05, 0.3, 0.1 + i * 0.05],
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      ))}

      {/* Central heart */}
      <motion.div
        className="absolute text-5xl md:text-7xl"
        animate={{ scale: [1, pulseScale * 1.1, 1] }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        ❤️
      </motion.div>

      {/* Beat words */}
      <div className="absolute bottom-[30%] flex flex-wrap justify-center gap-2 px-8 max-w-lg">
        {beats.map((word, i) => (
          beatIndex >= i && (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="font-display text-2xl md:text-4xl text-foreground/90 font-semibold"
            >
              {word}
            </motion.span>
          )
        ))}
      </div>

      {/* Final phase */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-[18%] font-body text-base md:text-lg text-muted-foreground text-center"
          >
            …and it's been like this since I met you ✨
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
