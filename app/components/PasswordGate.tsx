"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Heart = {
  left: number;
  size: number;
  duration: number;
  delay: number;
};

export default function PasswordGate({ children }: any) {
  const [ok, setOk] = useState(false);
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [explosion, setExplosion] = useState(false);

  const correct = "Prihil1";

  // ✅ SSR SAFE RANDOM
  useEffect(() => {
    const generated = Array.from({ length: 12 }).map(() => ({
      left: Math.random() * 100,
      size: 12 + Math.random() * 20,
      duration: 6 + Math.random() * 4,
      delay: Math.random() * 3,
    }));
    setHearts(generated);
  }, []);

  const handleSubmit = () => {
    if (pass === correct) {
      setExplosion(true);

      // delay for animation
      setTimeout(() => {
        setOk(true);
      }, 1500);
    } else {
      setError("Wrong password 😢");
    }
  };

  if (!ok) {
    return (
      <div className="min-h-screen flex items-center justify-center overflow-hidden relative bg-black">

        {/* 🌈 Animated Background */}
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

        {/* 💖 Floating Hearts */}
        {hearts.map((h, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
            }}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: h.duration,
              repeat: Infinity,
              delay: h.delay,
            }}
          >
            ❤️
          </motion.div>
        ))}

        {/* 💥 EXPLOSION EFFECT */}
        <AnimatePresence>
          {explosion && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-50"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 2, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="text-6xl">💖💥💖</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 💎 LOGIN CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: explosion ? 0 : 1, y: explosion ? -50 : 0 }}
          className="relative z-10 w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl"
        >

          <h1 className="text-white text-2xl text-center mb-6 font-semibold">
            Enter Our Secret ❤️
          </h1>

          {/* Input */}
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={pass}
              onChange={(e) => {
                setPass(e.target.value);
                setError("");
              }}
              placeholder="Enter password..."
              className="w-full px-4 py-3 pr-12 rounded-xl bg-white text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />

            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-black"
            >
              {show ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400 text-sm mt-2 text-center">{error}</p>
          )}

          {/* Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="w-full mt-6 bg-gradient-to-r from-pink-500 to-purple-500 py-3 rounded-xl text-white font-semibold"
          >
            Unlock ❤️
          </motion.button>

          <p className="text-gray-400 text-xs text-center mt-4">
            Only we know this 💖
          </p>

        </motion.div>

      </div>
    );
  }

  return children(ok);
}