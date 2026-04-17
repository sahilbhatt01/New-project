"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function Proposal() {
  const [yes, setYes] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => setLoaded(true), []);

  const handleYes = () => {
    setYes(true);

    const duration = 2500;
    const end = Date.now() + duration;

    const fire = () => {
      confetti({
        particleCount: 5,
        spread: 90,
        startVelocity: 35,
        origin: { x: Math.random(), y: Math.random() * 0.6 },
      });

      if (Date.now() < end) requestAnimationFrame(fire);
    };

    fire();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden px-4 py-10">

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a001f] to-black opacity-90" />

      {/* Floating hearts (lighter on mobile) */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-pink-400 opacity-20 animate-bounce"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${12 + Math.random() * 16}px`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            💖
          </span>
        ))}
      </div>

      {/* Card */}
      <div
        className={`relative z-10 w-full max-w-md sm:max-w-xl text-center 
        rounded-2xl sm:rounded-3xl border border-white/10 
        bg-white/5 backdrop-blur-xl shadow-2xl
        p-5 sm:p-8 md:p-10
        transition-all duration-700
        ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >

        {!yes ? (
          <>
            {/* Title */}
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
              In every universe…<br className="hidden sm:block" />
              I would still choose you 💫
            </h1>

            {/* Description */}
            <p className="mt-4 text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed px-1 sm:px-2">
              Every moment with you feels like a memory I never want to lose.
              Today, I just want to ask something from my heart.
            </p>

            {/* Question */}
            <h2 className="mt-6 text-lg sm:text-xl md:text-2xl font-semibold text-pink-400 animate-pulse">
              Will you always be mine? 💍
            </h2>

            {/* Button */}
            <button
              onClick={handleYes}
              className="mt-7 w-full sm:w-auto px-8 sm:px-10 py-3 rounded-full 
              bg-gradient-to-r from-pink-500 via-purple-500 to-red-500
              text-white font-semibold shadow-lg
              hover:scale-105 active:scale-95 transition"
            >
              YES ❤️
            </button>

            <p className="mt-4 text-[10px] sm:text-xs text-gray-500">
              One tap changes everything ✨
            </p>
          </>
        ) : (
          <div className="py-4 sm:py-6">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-pink-400 leading-snug">
              I Love You Forever 💕
            </h1>

            <p className="mt-5 text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
             {` You didn’t just say yes…  
              you turned my world into something beautiful.`}
            </p>

            <p className="mt-4 text-[10px] sm:text-xs text-gray-500">
             {`💌 From now on — it’s always us`} 
            </p>
          </div>
        )}
      </div>
    </div>
  );
}