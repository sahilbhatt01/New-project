"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Heart = {
  left: number;
  size: number;
  duration: number;
  delay: number;
};

export default function Hearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 25 }).map(() => ({
      left: Math.random() * 100,
      size: 14 + Math.random() * 24, // size variation
      duration: 5 + Math.random() * 6, // speed variation
      delay: Math.random() * 5,
    }));

    setHearts(generated);
  }, []);

  if (!hearts.length) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">

      {hearts.map((h, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 1, 0],
            x: [0, 20, -20, 0], // floating drift
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "easeInOut",
          }}
          className="absolute select-none"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
          }}
        >
          {/* 💖 Heart with glow */}
          <span className="text-pink-400 drop-shadow-[0_0_10px_rgba(255,105,180,0.8)]">
            ❤️
          </span>
        </motion.div>
      ))}

    </div>
  );
}