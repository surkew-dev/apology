import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const LINE_ITEMS = [
  { item: "Genuine laughter", qty: "∞", price: "priceless" },
  { item: "Being understood", qty: "1", price: "priceless" },
  { item: "Late night conversations", qty: "many", price: "priceless" },
  { item: "Honest moments", qty: "all", price: "priceless" },
  { item: "Feeling seen", qty: "1", price: "priceless" },
];

export const SceneReceipt = ({ onComplete }: Props) => {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [showTotal, setShowTotal] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [phase, setPhase] = useState(0);

  // ⏱️ Timing control
  const INTRO_DELAY = 1200;     // wait before first line
  const LINE_DELAY = 1100;      // slower, more readable
  const AFTER_LINES_PAUSE = 1500;

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // 🧾 Show receipt
    timers.push(setTimeout(() => setPhase(1), 400));

    // 📄 Show line items (after intro delay)
    LINE_ITEMS.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines(p => [...p, i]);
        }, INTRO_DELAY + i * LINE_DELAY)
      );
    });

    const END_LINES = INTRO_DELAY + LINE_ITEMS.length * LINE_DELAY;

    // 💰 Total
    timers.push(
      setTimeout(() => setShowTotal(true), END_LINES + 500)
    );

    // 💛 Thank you
    timers.push(
      setTimeout(() => setShowThanks(true), END_LINES + AFTER_LINES_PAUSE)
    );

    // 🎬 Transition to final
    timers.push(
      setTimeout(() => setPhase(2), END_LINES + 3500)
    );

    // ✅ Complete scene
    timers.push(
      setTimeout(() => onComplete(), END_LINES + 8000)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden">

      {/* 🧾 RECEIPT */}
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="receipt"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="w-full max-w-xs"
          >
            <div
              className="rounded-sm px-5 py-5 space-y-1 relative"
              style={{
                background: "hsla(45, 25%, 93%, 0.97)",
                boxShadow: "0 15px 50px hsla(0,0%,0%,0.3)",
              }}
            >

              {/* Header */}
              <div className="text-center pb-3 border-b border-dashed border-gray-300">
                <p className="font-body text-xs text-gray-400 uppercase tracking-[0.3em]">
                  order summary
                </p>
                <p className="font-display text-lg font-semibold text-gray-700 mt-0.5">
                  Things You've Given Me
                </p>
                <p className="font-body text-[10px] text-gray-400">
                  no refunds · no returns · ever
                </p>
              </div>

              {/* Items */}
              <div className="py-2 space-y-2">
                {LINE_ITEMS.map((line, i) => (
                  <AnimatePresence key={i}>
                    {visibleLines.includes(i) && (
                      <motion.div
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-between items-start gap-2"
                      >
                        <div className="flex gap-2 flex-1">
                          <span className="font-body text-[10px] text-gray-400 w-6">
                            {line.qty}x
                          </span>
                          <span className="font-body text-xs text-gray-600">
                            {line.item}
                          </span>
                        </div>

                        <span
                          className="font-display text-xs italic"
                          style={{ color: "hsla(320, 50%, 45%, 0.9)" }}
                        >
                          {line.price}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                ))}
              </div>

              {/* Total */}
              <AnimatePresence>
                {showTotal && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="border-t-2 border-gray-300 pt-3 mt-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-body text-xs font-semibold text-gray-600 uppercase tracking-widest">
                        Total
                      </span>
                      <span
                        className="font-display text-base font-semibold italic"
                        style={{ color: "hsla(320, 50%, 42%, 1)" }}
                      >
                        everything
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Thanks */}
              <AnimatePresence>
                {showThanks && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    className="text-center pt-3 pb-1 border-t border-dashed border-gray-300 mt-2"
                  >
                    <p className="font-display text-sm italic text-gray-500">
                      Thank you for being you. 💛
                    </p>
                    <p className="font-body text-[9px] text-gray-300 mt-1 uppercase tracking-widest">
                      customer appreciation: infinite
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💬 FINAL */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}
            >
              You can't put a price on any of it.
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              But if you could , you'd be priceless. 🧾
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};