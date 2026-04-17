"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoveTimer() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const start = new Date("2023-06-10T00:00:00");

    const update = () => {
      const now = new Date();
      const diff = now.getTime() - start.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTime({ days, hours, minutes, seconds });

      // 🎉 Milestone check
      if (days === 100 || days === 365 || days === 500 || days === 1000) {
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 4000);
      }
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative text-center py-20 overflow-hidden">

      {/* 🌈 Background Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-pink-500/20 blur-[140px] rounded-full left-1/2 -translate-x-1/2"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* 💖 Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-pink-400 mb-4 relative z-10">
        Our Time Together ❤️
      </h2>

      {/* 📅 Date */}
      <p className="text-gray-400 mb-10 relative z-10">
        Since June 10, 2023 💕
      </p>

      {/* 💎 Timer Boxes */}
      <div className="flex justify-center flex-wrap gap-4 relative z-10">

        <TimeBox label="Days" value={time.days} />
        <TimeBox label="Hours" value={time.hours} />
        <TimeBox label="Minutes" value={time.minutes} />
        <TimeBox label="Seconds" value={time.seconds} />

      </div>

      {/* 💬 Emotional Text */}
      <p className="mt-10 text-gray-300 relative z-10">
        Every second with you feels like magic ✨
      </p>

      {/* 💓 Heartbeat */}
      <motion.div
        className="text-4xl mt-6 relative z-10"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        ❤️
      </motion.div>

      {/* 🎉 Celebration Effect */}
      {celebrate && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          🎉 💖 🎉
        </motion.div>
      )}

    </div>
  );
}

/* 💎 Timer Box */
function TimeBox({ label, value }: { label: string; value: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className="bg-white/10 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-lg min-w-[80px]"
    >
      <div className="text-2xl md:text-3xl font-bold text-pink-400">
        {value}
      </div>
      <div className="text-xs text-gray-300">{label}</div>
    </motion.div>
  );
}