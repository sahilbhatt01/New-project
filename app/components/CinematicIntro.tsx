"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function CinematicIntro() {
  const [show, setShow] = useState(true);
  const [text, setText] = useState("");
  const [stars, setStars] = useState<
    { top: number; left: number; delay: number }[]
  >([]);

  const fullText = "This is our story... ❤️";

  // ⭐ Generate stars safely (no hydration error)
  useEffect(() => {
    setStars(
      Array.from({ length: 30 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  // ⌨️ Typing effect
  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 70);

    return () => clearInterval(typing);
  }, []);

  // ⏳ Auto hide
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 6000);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.5, delay: 4.5 }}
    >

      {/* 🌌 Animated Gradient Background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 20%, #1a1a2e, #000)",
            "radial-gradient(circle at 80% 80%, #2a0a2a, #000)",
            "radial-gradient(circle at 50% 50%, #0a0a1a, #000)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* 💖 Glow Orbs */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[120px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="absolute w-[300px] h-[300px] bg-purple-500/20 rounded-full blur-[120px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* ⭐ Stars */}
      {stars.map((s, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: s.delay,
          }}
        />
      ))}

      {/* 💬 Text Container */}
      <div className="relative text-center px-6">

        {/* ✨ Main Text */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-3xl md:text-6xl font-bold text-white leading-tight"
        >
          {text}
          <span className="animate-pulse">|</span>
        </motion.h1>

        {/* 💓 Sub Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-gray-300 mt-4 text-sm md:text-lg"
        >
          Every moment with you is a beautiful memory ✨
        </motion.p>

        {/* 💖 Heart Pulse */}
        <motion.div
          className="text-4xl mt-6"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          ❤️
        </motion.div>

      </div>

    </motion.div>
  );
}