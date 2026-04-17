"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { memories } from "./data/memories";
import { useEffect, useState } from "react";

const Hearts = dynamic(() => import("./components/Hearts"), { ssr: false });

// 🎯 Components
import MemorySlider from "./components/MemorySlider";
import LoveLetter from "./components/LoveLetter";
import LoveTimer from "./components/LoveTimer";
import VideoSection from "./components/VideoSection";
import SurprisePopup from "./components/SurprisePopup";
import MusicPlayer from "./components/MusicPlayer";
import CinematicIntro from "./components/CinematicIntro";
import FadeSection from "./components/FadeSection";
import PasswordGate from "./components/PasswordGate";
import Proposal from "./components/Proposal";

/* 💖 HERO COMPONENT (IMPORTANT FIX) */
function LoveHero() {
  const message = "I didn’t just fall in love… I found my forever ❤️";
  const [text, setText] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    let i = 0;
    const interval = setInterval(() => {
      setText(message.slice(0, i));
      i++;
      if (i > message.length) clearInterval(interval);
    }, 60);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null; // ✅ prevent hydration error

  return (
    <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

      {/* 🌈 Background Glow */}
      <motion.div
        className="absolute w-[500px] h-[500px] bg-pink-500/20 rounded-full blur-[140px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="absolute w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px]"
        animate={{ x: [0, 50, -50, 0], y: [0, -40, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* 💖 TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
      >
        My Love, My Life 💖
      </motion.h1>

      {/* 💬 TYPEWRITER */}
      <motion.p
        className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl min-h-[60px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {text}
        <span className="animate-pulse">|</span>
      </motion.p>

      {/* 💕 DESCRIPTION */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
        className="mt-6 text-gray-400 max-w-md text-sm md:text-base"
      >
        From the moment you came into my life, everything changed.  
        You became my happiness, my peace, and my reason to smile every day.  
        This is not just our story… it’s my favorite part of life ❤️
      </motion.p>

    </section>
  );
}

export default function Home() {
  return (
    <PasswordGate>
      {(unlocked: boolean) => (
        <main className="relative min-h-screen bg-black text-white overflow-hidden">

          {/* 💫 Background glow */}
          <div className="absolute inset-0 z-0">
            <div className="absolute w-[600px] h-[600px] bg-pink-500/20 blur-[150px] rounded-full top-[-100px] left-[-100px]" />
            <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full bottom-[-100px] right-[-100px]" />
          </div>

          {/* ✨ Effects */}
          <Hearts />
          <CinematicIntro />

          {/* 🎵 Music */}
          <MusicPlayer play={unlocked} />

          {/* 💖 HERO */}
          <LoveHero />

          {/* 📦 CONTENT */}
          <div className="relative z-10">

            <FadeSection>
              <LoveTimer />
            </FadeSection>

            <FadeSection>
              <MemorySlider memories={memories} />
            </FadeSection>

            <FadeSection>
              <VideoSection />
            </FadeSection>

            <FadeSection>
              <LoveLetter />
            </FadeSection>

            <FadeSection>
              <SurprisePopup />
            </FadeSection>

            <FadeSection>
              <Proposal />
            </FadeSection>

            <div className="text-center py-10 text-gray-400 text-sm">
              Made with ❤️ just for you
            </div>

          </div>

        </main>
      )}
    </PasswordGate>
  );
}