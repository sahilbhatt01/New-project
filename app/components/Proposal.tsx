"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function Proposal() {
  const [yes, setYes] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [typedText, setTypedText] = useState("");

  const message =
    "In every universe, in every lifetime… I would still choose you 💫";

  // ✅ Safe mount
  useEffect(() => {
    setLoaded(true);
  }, []);

  // ✅ Typing effect (stable)
  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      if (i < message.length) {
        setTypedText(message.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);

        // show rest after typing
        setTimeout(() => setShowQuestion(true), 600);
      }
    }, 40);

    return () => clearInterval(typing);
  }, []);

  // ✅ Confetti (safe)
  const handleYes = () => {
    setYes(true);

    const duration = 2500;
    const end = Date.now() + duration;

    const fire = () => {
      confetti({
        particleCount: 6,
        spread: 100,
        startVelocity: 40,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.6,
        },
      });

      if (Date.now() < end) requestAnimationFrame(fire);
    };

    fire();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden px-4 py-10">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a001f] to-black opacity-90" />

      {/* Floating hearts (SAFE version) */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-pink-400 opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${14 + Math.random() * 18}px`,
            }}
          >
            💖
          </span>
        ))}
      </div>

      {/* Card */}
      <div
        className={`relative z-10 w-full max-w-md sm:max-w-xl text-center 
        rounded-2xl border border-white/10 
        bg-white/5 backdrop-blur-xl shadow-2xl
        p-6 sm:p-10
        transition-all duration-700
        ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        {!yes ? (
          <>
            {/* Typing */}
            <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-white min-h-[80px]">
              {typedText}
              <span className="animate-pulse">|</span>
            </h1>

            {/* Show after typing */}
            {showQuestion && (
              <>
                <p className="mt-4 text-gray-300 text-sm leading-relaxed">
                  Every moment with you feels like something I never want to lose.
                </p>

                <h2 className="mt-6 text-xl sm:text-2xl font-semibold text-pink-400 animate-pulse">
                  Will you always be mine? 💍
                </h2>

                <button
                  onClick={handleYes}
                  className="mt-7 px-10 py-3 rounded-full 
                  bg-gradient-to-r from-pink-500 via-purple-500 to-red-500
                  text-white font-semibold shadow-lg
                  hover:scale-105 active:scale-95 transition"
                >
                  YES ❤️
                </button>

                <p className="mt-4 text-xs text-gray-500">
                  One tap changes everything ✨
                </p>
              </>
            )}
          </>
        ) : (
          <div className="py-6">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-pink-400">
              I Love You Forever 💕
            </h1>

            <p className="mt-5 text-gray-300 text-base">
              You didn’t just say yes… you made my world complete.
            </p>

            <p className="mt-4 text-sm text-gray-400">
              From now on — it’s always us 💫
            </p>
          </div>
        )}
      </div>
    </div>
  );
}