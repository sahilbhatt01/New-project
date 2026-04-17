"use client";

import { useEffect, useRef } from "react";

export default function MusicPlayer({ play }: { play: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (play && audioRef.current && !startedRef.current) {
      const audio = audioRef.current;
      startedRef.current = true;

      audio.volume = 0;
      audio.play().catch(() => {});

      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 0.6) {
          vol += 0.05;
          audio.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 200);
    }
  }, [play]);

  return (
    <audio ref={audioRef} src="/music/love.mp3" loop />
  );
}