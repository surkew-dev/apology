import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const notifications = [
  { app: "Messages", text: "Erivan: NIGGA,", time: "now" },
  { app: "Messages", text: "Erivan: MONKEY", time: "now" },
  { app: "Messages", text: "Erivan: maimink", time: "2:13 AM" },
  { app: "Messages", text: "Erivan: resho", time: "now" },
];
 
export const ScenePhoneNotification = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState<number[]>([]);
 
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      ...notifications.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1500 + i * 2500)
      ),
      setTimeout(() => setPhase(2), 1500 + notifications.length * 2500 + 1000),
      setTimeout(() => onComplete(), 1500 + notifications.length * 2500 + 7000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 relative">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 1 }}
            className="font-display text-base md:text-xl text-foreground/40 italic mb-8 text-center"
          >
            There are notifications that just feel different.
          </motion.p>
        )}
      </AnimatePresence>
 
      <div className="space-y-3 w-full max-w-sm relative z-10">
        {notifications.map((n, i) => (
          <AnimatePresence key={i}>
            {visible.includes(i) && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
                className="flex items-start gap-3 px-4 py-3 rounded-2xl backdrop-blur-sm"
                style={{
                  background: "hsla(220, 20%, 15%, 0.6)",
                  border: "1px solid hsla(220, 30%, 40%, 0.2)",
                  boxShadow: "0 4px 20px hsla(320, 50%, 30%, 0.15)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, hsla(320,60%,55%,0.4), hsla(280,60%,50%,0.4))" }}
                >
                  💬
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="font-body text-xs text-foreground/40 uppercase tracking-wide">{n.app}</p>
                    <p className="font-body text-xs text-foreground/30">{n.time}</p>
                  </div>
                  <p className="font-display text-sm md:text-base text-foreground/85 italic mt-0.5">{n.text}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
 
      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            key="final"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 font-display text-xl md:text-3xl text-glow-pink italic text-center absolute bottom-24"
            style={{ textShadow: "0 0 25px hsla(320, 80%, 75%, 0.4)" }}
          >
            Yours always make me smile first. 📱🩷
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};