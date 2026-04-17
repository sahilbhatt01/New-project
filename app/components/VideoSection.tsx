"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

type VideoItem = {
  id: number;
  src: string;
  title: string;
};

export default function VideoReel() {
  const [videos] = useState<VideoItem[]>([
    { id: 1, src: "/video/v1.mp4", title: "Memory 1 ❤️" },
    { id: 2, src: "/video/v2.mp4", title: "Memory 2 💕" },
    { id: 3, src: "/video/v3.mp4", title: "Memory 3 💖" },
    { id: 4, src: "/video/v4.mp4", title: "Memory 4 🌹" },
    { id: 5, src: "/video/v5.mp4", title: "Memory 5 💫" },
    { id: 6, src: "/video/v6.mp4", title: "Memory 6 ❤️‍🔥" },
    { id: 7, src: "/video/v7.mp4", title: "Memory 7 💞" },
    { id: 8, src: "/video/v8.mp4", title: "Memory 8 🌙" },
    { id: 9, src: "/video/v9.mp4", title: "Memory 9 💘" },
    { id: 10, src: "/video/v10.mp4", title: "Memory 10 ✨" },
    { id: 11, src: "/video/v11.mp4", title: "Memory 11 ✨" },
  ]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  // ESC to close modal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedVideo(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="h-screen w-full bg-black relative overflow-hidden">

      {/* 🌌 BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 via-black to-black blur-2xl" />

      {/* 🎬 SWIPER (same cinematic layout preserved) */}
      <Swiper
        modules={[Pagination, Autoplay, EffectCoverflow]}
        effect="coverflow"
        centeredSlides={true}
        slidesPerView={"auto"}
        loop={true}
        grabCursor={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 2.5,
          slideShadows: false,
        }}
        className="h-full flex items-center"
      >
        {videos.map((v, index) => (
          <SwiperSlide
            key={v.id}
            className="!w-[260px] md:!w-[360px] flex justify-center items-center"
          >
            {/* 🎥 CARD */}
            <div
              onClick={() => setSelectedVideo(v)}
              className="relative w-full h-[70vh] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
            >
              {/* VIDEO */}
              <video
                src={v.src}
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition duration-700"
                autoPlay={activeIndex === index}
                muted
                loop
                playsInline
              />

              {/* OVERLAYS */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />

              {/* ACTIVE GLOW */}
              {activeIndex === index && (
                <div className="absolute inset-0 bg-pink-500/10 blur-2xl animate-pulse" />
              )}

              {/* BORDER */}
              <div className="absolute inset-0 border border-pink-500/10 rounded-3xl" />

              {/* TAP HINT (mobile UX) */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-xs opacity-70">
                Tap to open
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🎥 CINEMATIC POPUP (NOT FULL SCREEN) */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ❌ CLOSE BUTTON */}
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-pink-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-lg transition"
            >
              ✕
            </button>

            {/* 🎬 VIDEO CARD */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-pink-500/20">
              <video
                src={selectedVideo.src}
                autoPlay
                controls
                playsInline
                className="w-full max-h-[65vh] object-cover"
              />

              {/* soft cinematic glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>

            {/* TITLE */}
            <p className="text-center text-white mt-3 text-sm opacity-80">
              {selectedVideo.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}