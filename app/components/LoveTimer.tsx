"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "Every second with you feels like magic ✨",
  "You're my favorite notification 💕",
  "Time stops when I'm with you ⏳",
  "You're my forever and always ❤️",
  "Every moment = a memory with you 💖",
];

export default function LoveTimer() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [celebrate, setCelebrate] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const start = new Date("2024-06-07T00:00:00");

    const update = () => {
      const now = new Date();
      const diff = now.getTime() - start.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTime({ days, hours, minutes, seconds });

      if (
        days === 100 ||
        days === 365 ||
        days === 500 ||
        days === 1000 ||
        days % 30 === 0
      ) {
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 3500);
      }
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 5000);
    return () => clearInterval(msgInterval);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-4">

      {/* 🌌 Background */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 via-black to-black" />
      </div>

      {/* 💫 Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-pink-500/20 blur-[150px] rounded-full"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* 💖 Title Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 mb-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wide">
          Our Love Story ❤️
        </h1>
        <p className="text-gray-400 mt-3 text-sm md:text-lg">
          Since June 7, 2024
        </p>
      </motion.div>

      {/* 💎 Timer Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="z-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl"
      >
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <TimeBox label="Days" value={time.days} />
          <TimeBox label="Hours" value={time.hours} />
          <TimeBox label="Minutes" value={time.minutes} />
          <TimeBox label="Seconds" value={time.seconds} />
        </div>
      </motion.div>

      {/* 💬 Message Section */}
      <div className="mt-10 h-[40px] z-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-gray-300 text-sm md:text-lg"
          >
            {messages[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 💓 Heart */}
      <motion.div
        className="text-5xl md:text-7xl mt-6 z-10"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      >
        ❤️
      </motion.div>

      {/* 🎉 Celebration Overlay */}
      <AnimatePresence>
        {celebrate && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-pink-500/10 backdrop-blur-lg text-5xl z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            🎉 💖 🎉
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 💎 Time Box */
function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: 1 }}
      className="relative px-5 py-4 md:px-6 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-lg min-w-[80px]"
    >
      <div className="text-3xl md:text-5xl font-bold text-pink-400">
        {value}
      </div>
      <div className="text-xs md:text-sm text-gray-300 mt-1">
        {label}
      </div>

      {/* glow border */}
      <div className="absolute inset-0 rounded-2xl border border-pink-500/20 blur-sm opacity-50" />
    </motion.div>
  );
}