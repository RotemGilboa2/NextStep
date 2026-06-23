import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';

const FOX_IMG = 'https://media.base44.com/images/public/6a1843fba0285b1268ed8a9b/899449001_image.png';

const TIPS = [
  "Update your LinkedIn headline to match your target role.",
  "Add at least 2 strong projects to your GitHub profile.",
  "Use action verbs in your CV — Built, Developed, Improved, Implemented.",
  "Track every job application so you can follow up on time.",
  "Prepare a short 60-second personal pitch before interviews.",
  "Apply to junior roles even if you don't match 100% of the requirements.",
  "Tailor your CV for each role — tweak the summary and skills section.",
  "Connect with Afeka alumni on LinkedIn and ask for referrals.",
  "Star and fork popular open-source projects to boost your GitHub.",
  "Practice coding challenges on LeetCode for at least 20 mins daily.",
];

export default function FloatingTipsAssistant() {
  const [open, setOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const nextTip = () => setTipIndex(i => (i + 1) % TIPS.length);

  return (
    <div className="fixed bottom-20 right-3 z-50 flex flex-col items-end gap-2">

      {/* Speech bubble popup — appears above the fox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="w-64 bg-card border border-primary/25 rounded-2xl shadow-2xl shadow-black/15 overflow-hidden"
            style={{ transformOrigin: 'bottom right' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-3.5 py-2.5 bg-primary/8 border-b border-primary/15">
              <div className="flex items-center gap-2">
                <img src={FOX_IMG} alt="Fox" className="w-6 h-6 object-contain rounded-full" />
                <span className="text-xs font-bold text-primary">Fox Tip</span>
                <span className="text-[10px] text-muted-foreground">#{tipIndex + 1}/{TIPS.length}</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-5 h-5 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>

            {/* Tip text */}
            <div className="px-3.5 py-3">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tipIndex}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs text-foreground leading-relaxed"
                >
                  "{TIPS[tipIndex]}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="px-3.5 pb-3.5 flex gap-2">
              <button
                onClick={nextTip}
                className="flex-1 flex items-center justify-center gap-1 h-8 bg-primary text-primary-foreground rounded-xl text-[11px] font-semibold hover:bg-primary/90 transition-colors"
              >
                Next tip <ChevronRight className="w-3 h-3" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="px-3 h-8 bg-muted text-foreground rounded-xl text-[11px] font-semibold hover:bg-muted/80 transition-colors"
              >
                Close
              </button>
            </div>

            {/* Speech bubble tail pointing right-down toward fox */}
            <div
              className="absolute bottom-[-7px] right-8 w-3.5 h-3.5 bg-card border-r border-b border-primary/25 rotate-45"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fox floating button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="relative w-16 h-16 flex items-end justify-center focus:outline-none"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.9 }}
        title="Fox Career Tips"
      >
        {/* Glow ring behind fox */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full"
          style={{ background: 'radial-gradient(circle, hsl(145 63% 42% / 0.35) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Shadow under fox */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2 bg-black/15 rounded-full blur-sm" />
        {/* Fox image */}
        <img
          src={FOX_IMG}
          alt="Fox assistant"
          className="relative w-14 h-14 object-contain drop-shadow-lg"
          style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}
        />
      </motion.button>
    </div>
  );
}