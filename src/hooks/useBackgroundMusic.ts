import { useEffect, useRef, useState, useCallback } from "react";

export const useBackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);
  const [muted, setMuted] = useState(false);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    try {
      const audio = new Audio("/background1.mp3");
      audio.loop = true;
      audio.volume = 0.5;
      audioRef.current = audio;
      audio.play().catch(() => {
        console.log("Audio autoplay blocked");
      });
    } catch (e) {
      console.log("Audio not available");
    }
  }, []);

  const toggle = useCallback(() => {
    setMuted(prev => {
      const newMuted = !prev;
      if (audioRef.current) {
        audioRef.current.volume = newMuted ? 0 : 0.5;
      }
      return newMuted;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return { muted, toggle, start };
};
