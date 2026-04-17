"use client";

import { useEffect, useRef, useState } from "react";

const film = [
  {
    title: "How it began",
    text: "I didn’t know it at first… but meeting you changed everything."
  },
  {
    title: "The realization",
    text: "Slowly, you became the thought I couldn’t escape… and didn’t want to."
  },
  {
    title: "The feeling",
    text: "You felt like warmth in a world that was too cold for too long."
  },
  {
    title: "The truth",
    text: "Loving you stopped being a choice… it became my nature."
  },
  {
    title: "Forever",
    text: "And if time resets… I will find you again. Always. ❤️"
  }
];

export default function NetflixRomanticFilmEngine() {
  const [scene, setScene] = useState(0);
  const [text, setText] = useState("");
  const [playing, setPlaying] = useState(true);

  const intervalRef = useRef<any>(null);
  const timeoutRef = useRef<any>(null);

  const current = film[scene];

  // 💥 SAFE TYPEWRITER ENGINE (FIXED)
  useEffect(() => {
    if (!playing) return;

    let i = 0;
    setText("");

    // clear previous interval safely
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    intervalRef.current = setInterval(() => {
      setText(current.text.slice(0, i));
      i++;

      if (i > current.text.length) {
        clearInterval(intervalRef.current);

        timeoutRef.current = setTimeout(() => {
          setScene((prev) => (prev + 1) % film.length); // 🔁 LOOP FIX
        }, 900);
      }
    }, 30);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [scene, playing]);

  // 🎮 manual next (always works)
  const nextScene = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setScene((prev) => (prev + 1) % film.length);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">

      {/* 🎥 Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950 to-pink-950 animate-slowZoom" />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* 🎬 Main UI */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-4">

        {/* 🎞️ Title */}
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mb-5 text-pink-200 text-center">
          {current.title}
        </h1>

        {/* 💌 Text */}
        <p className="text-center max-w-[90%] sm:max-w-2xl text-sm sm:text-lg md:text-xl leading-7 sm:leading-9 font-serif min-h-[100px]">
          {text}
          <span className="text-pink-300 animate-pulse ml-1">|</span>
        </p>

        {/* 🎮 Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => setPlaying(!playing)}
            className="px-4 py-2 sm:px-5 sm:py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs sm:text-sm"
          >
            {playing ? "Pause" : "Play"}
          </button>

          <button
            onClick={nextScene}
            className="px-4 py-2 sm:px-5 sm:py-2 rounded-full bg-pink-500/30 hover:bg-pink-500/50 text-xs sm:text-sm"
          >
            Next
          </button>
        </div>
      </div>

      {/* 🎬 Animation */}
      <style jsx>{`
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.12); }
        }

        .animate-slowZoom {
          animation: slowZoom 18s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
}