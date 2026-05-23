import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const FRAMES = [
  { emoji: "😂", caption: "the one where we couldn't stop" },
  { emoji: "🌙", caption: "the one where it was 3am and neither of us cared" },
  { emoji: "🤫", caption: "the one where we said too much and meant every word" },
  { emoji: "✨", caption: "the one where I realised you're different" },
  { emoji: "🫂", caption: "the one where I was glad you exist" },
];
 
const FRAME_DURATION = 2800;  // ms per frame while rolling
const PAUSE_DURATION = 5000;  // ms paused on frame 3
 
export const SceneFilmStrip = ({ onComplete }: Props) => {
  const [offset, setOffset] = useState(0);
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pausedFrame, setPausedFrame] = useState<number | null>(null);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];
 
    let frame = 0;
 
    const rollInterval = setInterval(() => {
      frame++;
      setOffset(frame);
 
      if (frame === 3) {
        clearInterval(rollInterval);
        setPaused(true);
        setPausedFrame(3);
 
        setTimeout(() => {
          setPaused(false);
          setPausedFrame(null);
 
          const roll2 = setInterval(() => {
            frame++;
            setOffset(frame);
            if (frame >= FRAMES.length + 2) {
              clearInterval(roll2);
              setPhase(2);
            }
          }, FRAME_DURATION);
 
          timers.push(roll2 as unknown as ReturnType<typeof setTimeout>);
        }, PAUSE_DURATION);
      }
    }, FRAME_DURATION);
 
    // Total time = initial delay + frames before pause + pause + frames after + final display
    const totalTime =
      500 +
      3 * FRAME_DURATION +
      PAUSE_DURATION +
      (FRAMES.length - 1) * FRAME_DURATION +
      7000;
 
    timers.push(setTimeout(() => onComplete(), totalTime));
 
    return () => {
      timers.forEach(t => clearTimeout(t as unknown as ReturnType<typeof setTimeout>));
      clearInterval(rollInterval);
    };
  }, [onComplete]);
 
  const currentFrameIdx = Math.min(offset, FRAMES.length - 1);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden relative">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="strip"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-xs space-y-4"
          >
            <p className="font-display text-sm text-foreground/40 italic text-center tracking-widest uppercase">
              now screening
            </p>
 
            {/* Film frame */}
            <motion.div
              className="relative rounded-md overflow-hidden mx-auto"
              style={{ width: 240, aspectRatio: "3/4" }}
              animate={paused ? { filter: "sepia(0.3) brightness(1.1)" } : { filter: "none" }}
              transition={{ duration: 0.6 }}
            >
              {/* Sprocket holes top */}
              <div
                className="absolute top-0 left-0 right-0 h-8 flex justify-around items-center px-2 z-10"
                style={{ background: "hsla(0,0%,5%,1)" }}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="w-3 h-4 rounded-sm bg-foreground/80" />
                ))}
              </div>
 
              {/* Frame content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFrameIdx}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 mt-8 mb-8 flex flex-col items-center justify-center gap-3 px-4"
                  style={{ background: "linear-gradient(145deg, hsla(260,30%,12%,1), hsla(260,25%,8%,1))" }}
                >
                  <motion.span
                    className="text-6xl"
                    animate={paused ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 1.2, repeat: paused ? Infinity : 0 }}
                  >
                    {FRAMES[currentFrameIdx]?.emoji}
                  </motion.span>
                  <p className="font-display text-xs md:text-sm italic text-center text-foreground/75 leading-relaxed">
                    {FRAMES[currentFrameIdx]?.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
 
              {/* Sprocket holes bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-8 flex justify-around items-center px-2 z-10"
                style={{ background: "hsla(0,0%,5%,1)" }}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="w-3 h-4 rounded-sm bg-foreground/80" />
                ))}
              </div>
 
              {/* Paused indicator */}
              <AnimatePresence>
                {paused && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-10 left-3 z-20"
                  >
                    <div className="flex gap-1">
                      <div className="w-1.5 h-5 rounded-sm bg-white/60" />
                      <div className="w-1.5 h-5 rounded-sm bg-white/60" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
 
            {/* Frame counter */}
            <p className="text-center font-body text-xs text-muted-foreground/40 tracking-widest">
              {String(currentFrameIdx + 1).padStart(2, "0")} / {String(FRAMES.length).padStart(2, "0")}
            </p>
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
            <p
              className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350,60%,72%,0.4)" }}
            >
              Every frame with you , a classic.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              I'd watch them all again. 🎞️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
 