import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneCandleFlame = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState<number>(0);
  const [blown, setBlown] = useState(false);
  const [relit, setRelit] = useState(false);

  useEffect(() => {
    const timers = [
      // Scene intro
      setTimeout(() => setPhase(1), 600),

      // First text
      setTimeout(() => setPhase(2), 4000),

      // Blow out
      setTimeout(() => {
        setBlown(true);
        setRelit(false);
      }, 8000),

      // Darkness pause (important emotional gap)
      setTimeout(() => setPhase(2.5), 9500),

      // Relight
      setTimeout(() => setRelit(true), 11500),

      // Final phase
      setTimeout(() => setPhase(3), 13500),

      // End scene
      setTimeout(() => onComplete(), 19000),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, hsla(260,30%,6%,1), hsla(25,20%,8%,1))",
        }}
      />

      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background:
            blown && !relit
              ? "radial-gradient(ellipse at 50% 45%, hsla(25,50%,20%,0.05), transparent 60%)"
              : "radial-gradient(ellipse at 50% 45%, hsla(40,80%,50%,0.12), hsla(25,70%,40%,0.06) 40%, transparent 65%)",
        }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Candle + Flame */}
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center gap-1 relative z-10"
          >
            <AnimatePresence mode="wait">
              
              {/* NORMAL FLAME */}
              {!blown && !relit && (
                <motion.div
                  key="flame"
                  initial={{ opacity: 0, scaleY: 0.8 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  exit={{ scaleY: 0, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative flex items-end justify-center"
                  style={{ width: 28, height: 48 }}
                >
                  {/* Glow */}
                  <motion.div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                      width: 44,
                      height: 44,
                      background:
                        "radial-gradient(circle, hsla(40,90%,65%,0.25), transparent 70%)",
                      bottom: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                    animate={{ scale: [1, 1.2, 0.95, 1.15, 1] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Flame */}
                  <motion.div
                    style={{
                      width: 14,
                      height: 38,
                      background:
                        "linear-gradient(180deg, hsla(45,100%,75%,0.95), hsla(25,100%,55%,0.9), hsla(5,90%,40%,0.5))",
                      borderRadius:
                        "50% 50% 20% 20% / 60% 60% 30% 30%",
                      filter: "blur(1px)",
                    }}
                    animate={{
                      scaleX: [1, 1.15, 0.9, 1.1, 1],
                      scaleY: [1, 0.92, 1.08, 0.95, 1],
                      rotate: [-2, 3, -3, 2, -1],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              )}

              {/* RELIT FLAME */}
              {relit && (
                <motion.div
                  key="relitFlame"
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="relative flex items-end justify-center"
                  style={{ width: 28, height: 48 }}
                >
                  <motion.div
                    style={{
                      width: 14,
                      height: 38,
                      background:
                        "linear-gradient(180deg, hsla(45,100%,75%,0.95), hsla(25,100%,55%,0.9), hsla(5,90%,40%,0.5))",
                      borderRadius:
                        "50% 50% 20% 20% / 60% 60% 30% 30%",
                      filter: "blur(1px)",
                    }}
                    animate={{
                      scaleX: [1, 1.15, 0.9, 1.1, 1],
                      rotate: [-2, 3, -3, 2, -1],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Candle body */}
            <div
              className="rounded-sm relative overflow-hidden"
              style={{
                width: 22,
                height: 90,
                background:
                  "linear-gradient(180deg, hsla(45,30%,82%,1), hsla(45,25%,72%,1))",
              }}
            >
              <div
                className="absolute inset-y-0 left-2 w-px opacity-30"
                style={{ background: "hsla(45,20%,60%,1)" }}
              />
              <div
                className="absolute top-0 right-1 w-3 rounded-b-full"
                style={{
                  height: 18,
                  background: "hsla(45,30%,80%,0.7)",
                }}
              />
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-4"
                style={{ background: "hsla(0,0%,15%,1)" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TEXT */}
      <div className="relative z-10 text-center px-8 space-y-6 mt-8">
        <AnimatePresence mode="wait">

          {phase === 2 && !blown && (
            <motion.p
              key="p2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-lg md:text-2xl text-foreground/65 italic"
            >
              Some feelings, no matter what ...
            </motion.p>
          )}

          {blown && !relit && phase >= 2 && (
            <motion.p
              key="blownText"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic"
            >
              You can try to put them out.
            </motion.p>
          )}

          {relit && phase < 3 && (
            <motion.p
              key="relitText"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="font-display text-xl md:text-3xl text-glow-warm italic"
            >
              They always come back.
            </motion.p>
          )}

          {phase >= 3 && (
            <motion.p
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
            >
              What I feel for you
              <br />
              doesn't blow out. 🕯️
            </motion.p>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};