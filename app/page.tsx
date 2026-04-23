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


// 💖 ULTRA CINEMATIC LOVE HERO
function LoveHero() {
  const lines = [
    "I didn’t just fall in love…",
    "I found my forever ❤️",
    "And in you, I found my home 🏡",
  ];

  const [displayed, setDisplayed] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    let lineIndex = 0;
    let charIndex = 0;

    const interval = setInterval(() => {
      if (lineIndex < lines.length) {
        const current = lines[lineIndex].slice(0, charIndex + 1);
        charIndex++;

        setDisplayed((prev) => {
          const copy = [...prev];
          copy[lineIndex] = current;
          return copy;
        });

        if (charIndex === lines[lineIndex].length) {
          lineIndex++;
          charIndex = 0;
        }
      } else {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

      {/* 🌌 SOFTER BACKGROUND (reduced intensity) */}
      <div className="absolute w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[160px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[140px]" />

      {/* 💖 TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-4xl md:text-7xl font-extrabold leading-tight text-white"
        style={{
          textShadow: "0 0 30px rgba(255, 105, 180, 0.6)",
        }}
      >
        <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
          My Love,
        </span>
        <br />
        <span className="text-white">My Life 💖</span>
      </motion.h1>

      {/* ✨ TYPEWRITER */}
      <div className="mt-8 space-y-2 min-h-[100px]">
        {displayed.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg md:text-xl text-gray-200"
            style={{
              textShadow: "0 0 12px rgba(0,0,0,0.9)",
            }}
          >
            {line}
            {i === displayed.length - 1 && (
              <span className="animate-pulse">|</span>
            )}
          </motion.p>
        ))}
      </div>

      {/* 💕 DESCRIPTION */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="mt-8 max-w-xl text-gray-300 text-sm md:text-base leading-relaxed"
        style={{
          textShadow: "0 0 14px rgba(0,0,0,0.95)",
        }}
      >
        You walked into my life like a quiet moment…  
        and became the most beautiful chapter of my story.  
        <br /><br />
        With you, even silence feels warm,  
        and every second turns into a memory I never want to lose.  
        <br /><br />
        If love had a face… it would be you ❤️
      </motion.p>

      {/* 💓 HEART GLOW */}
      <motion.div
        className="mt-10 w-20 h-20 rounded-full bg-pink-500/20 blur-2xl"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

    </section>
  );
}


export default function Home() {
  return (
    <PasswordGate>
      {(unlocked: boolean) => (
        <main className="relative min-h-screen bg-black text-white overflow-hidden">

          {/* 🌈 GLOBAL BACKGROUND */}
          <div className="absolute inset-0 z-0">
            <div className="absolute w-[600px] h-[600px] bg-pink-500/20 blur-[150px] rounded-full top-[-100px] left-[-100px]" />
            <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full bottom-[-100px] right-[-100px]" />
          </div>

          {/* ✨ EFFECTS */}
          <Hearts />
          <CinematicIntro />

          {/* 🎵 MUSIC */}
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