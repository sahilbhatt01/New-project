"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SurprisePopup() {
  const [open, setOpen] = useState(false);
  const [typedText, setTypedText] = useState("");

  const message = `Every moment with you feels special in a way I can’t explain...

You turned ordinary days into memories I never want to forget.

Even in silence, your presence feels like comfort.

And no matter what happens in life…

You will always matter to me ❤️`;

  // ✨ Typing Effect
  useEffect(() => {
    if (open) {
      let i = 0;
      setTypedText("");

      const interval = setInterval(() => {
        setTypedText(message.slice(0, i));
        i++;
        if (i > message.length) clearInterval(interval);
      }, 25);

      return () => clearInterval(interval);
    }
  }, [open]);

  return (
    <div className="text-center py-16 px-4">
      {/* Trigger Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setOpen(true)}
        className="bg-gradient-to-r from-pink-500 to-rose-500 
                   hover:from-pink-600 hover:to-rose-600
                   text-white px-8 py-3 rounded-full shadow-xl 
                   w-full max-w-xs sm:w-auto font-semibold tracking-wide"
      >
        Open Surprise 💖
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Background Overlay */}
            <div
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-xl 
                         bg-white rounded-t-3xl sm:rounded-3xl
                         shadow-[0_-10px_40px_rgba(0,0,0,0.3)]
                         max-h-[90vh] overflow-y-auto"
            >
              {/* Drag Handle */}
              <div className="flex justify-center py-3">
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>

              {/* Content */}
              <div className="px-6 pb-8 text-center">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-5xl mb-3"
                >
                  💖
                </motion.div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  A Little Piece of My Heart
                </h2>

                <p className="text-gray-600 text-sm mb-5">
                  Not just words… but feelings I truly mean.
                </p>

                {/* Message */}
                <div
                  className="bg-pink-50 border border-pink-200 
                             rounded-2xl p-4 text-left 
                             text-gray-800 text-sm leading-relaxed 
                             whitespace-pre-line min-h-[140px]"
                >
                  {typedText}
                </div>

                {/* Extra Section */}
                <div className="mt-5 text-sm text-gray-700 space-y-2">
                  <p>🌹 You are someone truly special.</p>
                  <p>✨ You made everything better.</p>
                  <p>💭 You stay in my thoughts… always.</p>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setOpen(false)}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 
                               hover:from-pink-600 hover:to-rose-600 
                               text-white py-2 rounded-full"
                  >
                    Close 💕
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => alert("I feel the same 💖")}
                    className="flex-1 border border-pink-400 text-pink-600 
                               hover:bg-pink-50 py-2 rounded-full"
                  >
                    Reply 💌
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}