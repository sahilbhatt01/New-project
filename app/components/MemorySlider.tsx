"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
// @ts-ignore
import "swiper/css";
// @ts-ignore
import "swiper/css/pagination";
// @ts-ignore
import "swiper/css/effect-coverflow";

export default function MemorySlider({ memories }: any) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className="py-20 px-4 max-w-6xl mx-auto">

      {/* 💖 Title */}
      <h2 className="text-center text-3xl md:text-5xl font-bold text-pink-400 mb-12">
        Our Love Moments 💕
      </h2>

      {/* 🎬 FIXED SLIDER WRAPPER */}
      <div className="w-full h-[350px] md:h-[450px] flex items-center justify-center">

        <Swiper
          modules={[Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          grabCursor={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 150,
            modifier: 2.5,
            slideShadows: false,
          }}
          className="w-full h-full"
        >
          {memories.map((m: any) => (
            <SwiperSlide
              key={m.id}
              className="!w-[280px] md:!w-[350px] flex justify-center"
            >
              <div
                onClick={() => setActiveImage(m.image)}
                className="relative w-full h-full rounded-2xl overflow-hidden cursor-pointer group shadow-xl"
              >

                {/* 📸 IMAGE CENTER FIX */}
                <div className="w-full h-full flex items-center justify-center bg-black">
                  <img
                    src={m.image}
                    alt={m.title}
                    className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-110"
                  />
                </div>

                {/* 🌈 OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* 💬 TEXT */}
                <div className="absolute bottom-4 left-4 right-4 text-white text-center">
                  <h3 className="text-[12px] font-bold">{m.title}</h3>
                  <p className="text-[8px] text-gray-300">{m.desc}</p>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

      {/* 💖 FULLSCREEN VIEW */}
      {activeImage && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4"
          onClick={() => setActiveImage(null)}
        >
          <img
            src={activeImage}
            className="max-w-full max-h-full object-contain rounded-xl"
          />

          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 text-white text-3xl"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  );
}