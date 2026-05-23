import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const memories = [
  { text: "late night conversations…", echo: true },
  { text: "mixing sorani and badini", echo: true },
  { text: "laughing at something only we'd understand 😭", echo: false },
  { text: "my unfunny jokes", echo: false },
  { text: "hours passed like minutes 💫", echo: true },
  { text: "a connection that shouldn't have been this real ✨", echo: false },
];

export const Scene3 = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const timers = memories.map((_, i) =>
      setTimeout(() => setVisible(prev => [...prev, i]), 800 * (i + 1))
    );
    const doneTimer = setTimeout(() => onComplete(), 800 * memories.length + 4000);
    return () => { timers.forEach(clearTimeout); clearTimeout(doneTimer); };
  }, [onComplete]);

  const positions = [
    { x: "15%", y: "25%" }, { x: "65%", y: "15%" },
    { x: "30%", y: "55%" }, { x: "72%", y: "50%" },
    { x: "18%", y: "78%" }, { x: "68%", y: "78%" },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {memories.map((m, i) => visible.includes(i) && (
        <motion.div key={i}
          initial={{ opacity: 0, scale: 0.5, filter: "blur(8px)" }}
          animate={{ opacity: expanded === null ? 1 : expanded === i ? 1 : 0.2, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute"
          style={{ left: positions[i].x, top: positions[i].y, transform: "translate(-50%, -50%)" }}
          onClick={() => setExpanded(expanded === i ? null : i)}>
          <div className="px-4 py-2.5 rounded-full cursor-pointer"
            style={{
              background: m.echo
                ? "hsla(260,30%,20%,0.5)"
                : "linear-gradient(135deg, hsla(320,40%,28%,0.6), hsla(280,40%,28%,0.6))",
              border: `1px solid hsla(${m.echo ? "260,30%,35%" : "320,40%,45%"},0.35)`,
              backdropFilter: "blur(4px)",
            }}>
            <p className={`font-display italic whitespace-nowrap ${
              m.echo ? "text-xs md:text-sm text-foreground/55" : "text-sm md:text-base text-foreground/85"
            }`}>
              {m.text}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
