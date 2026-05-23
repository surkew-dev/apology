import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  muted: boolean;
  onToggle: () => void;
}

export const MuteButton = ({ muted, onToggle }: Props) => (
  <motion.button
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2 }}
    onClick={(e) => { e.stopPropagation(); onToggle(); }}
    className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-secondary/50 backdrop-blur-md flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors border border-border/30"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
  >
    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
  </motion.button>
);
