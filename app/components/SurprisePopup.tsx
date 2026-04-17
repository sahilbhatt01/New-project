"use client";

import { useState } from "react";

export default function SurprisePopup() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-center py-16 px-4">
      {/* Trigger */}
      <button
        onClick={() => setOpen(true)}
        className="bg-pink-500 hover:bg-pink-600 transition text-white px-6 py-3 rounded-full shadow-lg w-full max-w-xs sm:w-auto"
      >
        Open Surprise 💖
      </button>

      {/* Modal */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 px-3 sm:px-6"
        >
          {/* Box */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md sm:max-w-lg max-h-[85vh] overflow-y-auto
                       bg-white rounded-3xl shadow-2xl p-5 sm:p-8 text-center"
          >
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black text-2xl"
            >
              ✕
            </button>

            {/* Icon */}
            <div className="text-5xl mb-3">💖</div>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              A Special Surprise for You
            </h2>

            <p className="text-gray-600 text-sm sm:text-base mb-5">
              Something I wanted to tell you from my heart…
            </p>

            {/* Message Box */}
            <div className="bg-pink-50 border border-pink-200 rounded-2xl p-4 sm:p-5 text-gray-800 text-sm sm:text-base leading-relaxed text-left">
              Every moment with you feels special in a way I can’t explain.
              <br /><br />
              You turned normal days into memories I never want to forget.
              <br /><br />
              And no matter what happens in life…
              <br />
              <span className="font-semibold text-pink-600">
                You will always matter to me ❤️
              </span>
            </div>

            {/* Quote */}
            <div className="mt-4 bg-gray-50 border rounded-xl p-3 text-xs sm:text-sm text-gray-700">
              “Some people come into your life and change everything beautifully.”
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-full"
              >
                Close 💕
              </button>

              <button
                onClick={() => alert("I feel the same 💖")}
                className="flex-1 border border-pink-400 text-pink-600 hover:bg-pink-50 py-2 rounded-full"
              >
                Reply 💌
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}