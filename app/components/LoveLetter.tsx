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

export default function UltraNoAssetsLove() {
  const [scene, setScene] = useState(0);
  const [text, setText] = useState("");
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const intervalRef = useRef<any>(null);
  const timeoutRef = useRef<any>(null);

  const current = film[scene];

  // 🎬 CINEMATIC TYPEWRITER
  useEffect(() => {
    if (!playing) return;

    let i = 0;
    setText("");
    setProgress(0);

    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);

    intervalRef.current = setInterval(() => {
      setText(current.text.slice(0, i));
      setProgress((i / current.text.length) * 100);

      let speed = 45;
      const char = current.text[i];

      if ([".", "…"].includes(char)) speed = 160;
      if (char === ",") speed = 120;
      if (char === " ") speed = 30;

      i++;

      if (i > current.text.length) {
        clearInterval(intervalRef.current);

        timeoutRef.current = setTimeout(() => {
          setScene((prev) => (prev + 1) % film.length);
        }, Math.min(4500, current.text.length * 70));
      }
    }, 45);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, [scene, playing]);

  const next = () => {
    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);
    setScene((prev) => (prev + 1) % film.length);
  };

  const prev = () => {
    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);
    setScene((prev) => (prev - 1 + film.length) % film.length);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-white">

      {/* 🌌 AURORA BACKGROUND */}
      <div className="absolute inset-0 bg-black">
        <div className="aurora one" />
        <div className="aurora two" />
        <div className="aurora three" />
      </div>

      {/* 💞 FLOATING HEARTS */}
      <div className="hearts">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i}>❤️</span>
        ))}
      </div>

      {/* 🎬 CONTENT */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 text-center">

        <h1 className="text-3xl sm:text-5xl font-semibold text-pink-200 mb-6 animate-fade">
          {current.title}
        </h1>

        <p className="max-w-xl text-base sm:text-xl font-serif leading-relaxed min-h-[140px]">
          {text}
          <span className="ml-1 animate-pulse text-pink-400">|</span>
        </p>

        {/* 📊 PROGRESS */}
        <div className="w-full max-w-md mt-6 h-[4px] bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-pink-400 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* 🎮 CONTROLS */}
        <div className="mt-6 flex gap-3 flex-wrap justify-center">
          <button onClick={prev} className="glass">◀</button>
          <button onClick={() => setPlaying(!playing)} className="glass">
            {playing ? "Pause" : "Play"}
          </button>
          <button onClick={next} className="glass">▶</button>
        </div>
      </div>

      {/* 💎 STYLES */}
      <style jsx>{`
        .glass {
          padding: 10px 16px;
          border-radius: 999px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          font-size: 14px;
          transition: 0.3s;
        }

        .glass:hover {
          background: rgba(255,255,255,0.2);
        }

        /* 🌌 Aurora effect */
        .aurora {
          position: absolute;
          width: 600px;
          height: 600px;
          filter: blur(120px);
          opacity: 0.4;
          animation: move 12s infinite alternate ease-in-out;
        }

        .one { background: #ff4d8d; top: -100px; left: -100px; }
        .two { background: #9b5cff; bottom: -100px; right: -100px; }
        .three { background: #ff7ac6; top: 50%; left: 30%; }

        @keyframes move {
          0% { transform: translate(0,0); }
          100% { transform: translate(80px, -60px); }
        }

        /* 💞 hearts */
        .hearts span {
          position: absolute;
          bottom: -20px;
          font-size: 16px;
          animation: floatUp 7s linear infinite;
        }

        .hearts span:nth-child(odd) { left: 25%; }
        .hearts span:nth-child(even) { left: 70%; }

        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }

        .animate-fade {
          animation: fade 1s ease;
        }

        @keyframes fade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}