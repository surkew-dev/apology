import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const popups = [
  "the voice note I listened to 99 times 😭",
  "staying up until 4am for NO reason 🤡",
  "Narrator: they had reasons. strong ones. 💀",
  "typing and deleting for 20 minutes 🧠❌",
];

export const Scene5 = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [shownPopups, setShownPopups] = useState<number[]>([]);
  const [emojis, setEmojis] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 3000),
      ...popups.map((_, i) =>
        setTimeout(() => setShownPopups(p => [...p, i]), 4000 + i * 1200)
      ),
    ];
    const jokes = ["😂", "🤣", "💀", "😭", "🫠", "😩", "🌐"];
    let eid = 0;
    const interval = setInterval(() => {
      setEmojis(prev => [...prev.slice(-12), {
        id: eid++, emoji: jokes[Math.floor(Math.random() * jokes.length)],
        x: Math.random() * 80 + 10, y: Math.random() * 60 + 10,
      }]);
    }, 600);
    const done = setTimeout(() => onComplete(), 4000 + popups.length * 1200 + 3000);
    return () => { timers.forEach(clearTimeout); clearTimeout(done); clearInterval(interval); };
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {emojis.map(e => (
        <motion.div key={e.id}
          className="absolute text-xl md:text-2xl pointer-events-none"
          style={{ left: `${e.x}%`, top: `${e.y}%` }}
          initial={{ opacity: 0, scale: 0.3, y: 0 }}
          animate={{ opacity: [0, 0.7, 0], scale: [0.3, 1, 0.8], y: [-20, -60] }}
          transition={{ duration: 1.8 }}>
          {e.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 text-center space-y-6 px-8">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl italic text-foreground/55">
              and then there were the moments that were just… ours.
            </motion.p>
          )}
          {phase >= 2 && (
            <motion.div key="p2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
              {popups.map((p, i) => shownPopups.includes(i) && (
                <motion.div key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30, rotate: i % 2 === 0 ? -3 : 3 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                  className="inline-block mx-2 px-4 py-2 rounded-xl text-sm md:text-base font-display italic"
                  style={{
                    background: ["hsla(320,40%,25%,0.6)","hsla(280,40%,25%,0.6)","hsla(40,40%,22%,0.6)","hsla(200,40%,22%,0.6)"][i],
                    border: `1px solid hsla(${[320,280,40,200][i]},40%,45%,0.3)`,
                  }}>
                  {p}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
