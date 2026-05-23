import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
 
interface Props { onComplete: () => void; }
 
const MAX_CHARS = 1000;
 
// ─── EmailJS config ────────────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com  →  create a free account
// 2. Add a service (Gmail) → copy the Service ID below
// 3. Create an email template with variables {{reply}} and {{sent_at}}
//    Set "To Email" in the template to surkewehsan@gmail.com
//    Copy the Template ID below
// 4. Go to Account → API Keys → copy your Public Key below
const EMAILJS_SERVICE_ID  = "service_ygsdv6m";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_ap0t92k";  // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY  = "YCqmtzPzfch9XfvNX";   // e.g. "user_XXXXXXXXXXXXXXX"
// ───────────────────────────────────────────────────────────────────────────
 
declare global {
  interface Window { emailjs: any; }
}
 
export const SceneHerAnswer = ({ onComplete }: Props) => {
  const [phase, setPhase]           = useState(0);
  const [text, setText]             = useState("");
  const [submitted, setSubmitted]   = useState(false);
  const [sending, setSending]       = useState(false);
  const [sendError, setSendError]   = useState(false);
  const [savedAnswer, setSavedAnswer] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
 
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);
 
  useEffect(() => {
    const stored = localStorage.getItem("erivan_answer");
    if (stored) setSavedAnswer(stored);
  }, []);
 
  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;
 
    setSending(true);
    setSendError(false);
 
    // Save locally first so she always sees her answer even if email fails
    localStorage.setItem("erivan_answer", trimmed);
    setSavedAnswer(trimmed);
 
    try {
      // EmailJS send — window.emailjs loaded via CDN in index.html
      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          reply:    trimmed,
          sent_at:  new Date().toLocaleString("en-US", {
            weekday: "long", year: "numeric", month: "long",
            day: "numeric", hour: "2-digit", minute: "2-digit",
          }),
        },
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError(true);
      // Still mark as submitted locally so she sees confirmation
      setSubmitted(true);
    } finally {
      setSending(false);
    }
 
    setTimeout(() => onComplete(), 6000);
  };
 
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
  };
 
  return (
    <div
      className="relative flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden"
      onClick={e => e.stopPropagation()}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 40%, hsla(140,40%,15%,0.3) 0%, transparent 70%)" }}
      />
 
      <div className="relative z-10 w-full max-w-md text-center space-y-8">
 
        {/* Title */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5 }} className="space-y-2">
              <motion.p className="font-display text-3xl md:text-5xl italic"
                style={{ color: "hsla(140,60%,72%,1)", textShadow: "0 0 30px hsla(140,70%,55%,0.4)" }}>
                Your turn.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.55 }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="font-body text-sm text-foreground/50">
                I did all the talking. Now it's yours.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
 
        {/* Input */}
        <AnimatePresence>
          {phase >= 2 && !submitted && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }} className="space-y-4">
 
              {savedAnswer && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-xs font-body text-foreground/30 italic">
                  (you wrote something before , it's still here)
                </motion.div>
              )}
 
              <div className="relative rounded-2xl p-px"
                style={{ background: "linear-gradient(135deg, hsla(140,50%,40%,0.4), hsla(280,50%,40%,0.3), hsla(40,50%,40%,0.2))" }}>
                <div className="rounded-2xl overflow-hidden" style={{ background: "hsla(260,30%,8%,0.9)" }}>
                  <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={e => setText(e.target.value.slice(0, MAX_CHARS))}
                    onKeyDown={handleKeyDown}
                    placeholder="Erivan, what do you want to say?"
                    autoFocus
                    rows={5}
                    className="w-full bg-transparent px-5 py-4 font-display text-base md:text-lg text-foreground/90 italic placeholder:text-foreground/25 resize-none outline-none leading-relaxed"
                    style={{ caretColor: "hsla(140,70%,65%,1)" }}
                  />
                  <div className="flex items-center justify-between px-5 pb-3">
                    <span className="text-xs font-body text-foreground/25 tabular-nums">
                      {text.length}/{MAX_CHARS}
                    </span>
                    <span className="text-xs font-body text-foreground/20 italic">
                      ⌘+Enter to send
                    </span>
                  </div>
                </div>
              </div>
 
              <motion.button
                onClick={handleSubmit}
                whileHover={{ scale: sending ? 1 : 1.03 }}
                whileTap={{ scale: sending ? 1 : 0.97 }}
                disabled={!text.trim() || sending}
                className="w-full py-3 px-6 rounded-xl font-display text-base italic transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: text.trim() && !sending
                    ? "linear-gradient(135deg, hsla(140,50%,30%,0.8), hsla(280,50%,35%,0.8))"
                    : "hsla(260,20%,20%,0.5)",
                  border: "1px solid hsla(140,50%,45%,0.3)",
                  color: "hsla(140,60%,80%,1)",
                }}>
                {sending ? "sending… 💌" : "send my answer ✉️"}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
 
        {/* Success */}
        <AnimatePresence>
          {submitted && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }} className="space-y-6">
 
              <motion.p className="font-display text-2xl md:text-4xl italic"
                style={{ color: "hsla(140,60%,72%,1)", textShadow: "0 0 30px hsla(140,70%,55%,0.4)" }}>
                Thank you for writing back. 💚
              </motion.p>
 
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1.5 }}
                className="mx-auto max-w-xs px-6 py-4 rounded-xl italic font-display text-base text-foreground/80 leading-relaxed"
                style={{ background: "hsla(140,20%,10%,0.6)", border: "1px solid hsla(140,40%,35%,0.3)" }}>
                "{savedAnswer || text}"
              </motion.div>
 
              {!sendError && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.45 }}
                  transition={{ delay: 1.5, duration: 1.5 }}
                  className="font-body text-xs text-foreground/35 italic">
                  he'll receive it. 📬
                </motion.p>
              )}
 
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}
                transition={{ delay: 2.5, duration: 2 }}
                className="font-body text-xs text-foreground/30 italic">
                whatever you wrote , it means something. 🌿
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
 
      </div>
    </div>
  );
};
 