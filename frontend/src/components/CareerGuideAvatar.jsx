import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';

const CAREER_TIPS = [
  "Add 2–3 strong projects to your GitHub with clear READMEs.",
  "Your LinkedIn headline should clearly show your target role.",
  "A good CV is short, focused, and achievement-based.",
  "Practice LeetCode by topic — start with arrays and strings.",
  "Complete each stage to unlock your next career step!",
  "Tailor your CV summary for each job you apply to.",
  "Connect with alumni on LinkedIn and ask for referrals.",
  "Apply to junior roles even if you don't match 100% of requirements.",
  "Use action verbs: Built, Developed, Improved, Implemented.",
  "Prepare a 60-second personal pitch before every interview.",
  "Ask for feedback after every interview — even rejections are learning.",
  "Network at meetups — many jobs are never posted online.",
];

// Leaning fox image (default state - resting on nav)
const FOX_LEAN_URL = "https://media.base44.com/images/public/6a1843fba0285b1268ed8a9b/9a6fa3163_5a2a1c57-7f6b-4cc7-bc7e-7c829e3d40cd.png";
// Active/awake fox image (on hover)
const FOX_ACTIVE_URL = "https://media.base44.com/images/public/6a1843fba0285b1268ed8a9b/7ee93415f_WhatsAppImage2026-05-28at204816.png";

export default function CareerGuideAvatar({ mode = 'idle' }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [isHappy, setIsHappy] = useState(false);
  const happyTimerRef = useRef(null);

  const handleClick = () => {
    setTipIndex(Math.floor(Math.random() * CAREER_TIPS.length));
    setIsHappy(true);
    clearTimeout(happyTimerRef.current);
    happyTimerRef.current = setTimeout(() => setIsHappy(false), 4000);
    setOpen(v => !v);
  };

  const nextTip = (e) => {
    e.stopPropagation();
    setTipIndex(i => (i + 1) % CAREER_TIPS.length);
  };

  const closeBubble = (e) => {
    e && e.stopPropagation();
    setOpen(false);
    setIsHappy(false);
  };

  useEffect(() => () => clearTimeout(happyTimerRef.current), []);

  return (
    <>
      <style>{`
        @keyframes bubble-in {
          0%   { opacity: 0; transform: scale(0.75) translateY(10px); }
          70%  { transform: scale(1.04) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes tip-in {
          from { opacity: 0; transform: translateX(8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .bubble-pop { animation: bubble-in 0.32s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .tip-slide  { animation: tip-in 0.22s ease-out forwards; }
      `}</style>

      {/* Fixed floating wrapper — rests on top of bottom nav */}
      <div
        className="fixed bottom-[56px] right-4 z-50 flex flex-col items-end gap-2"
        style={{ pointerEvents: 'none' }}
      >
        {/* Speech Bubble */}
        {open && (
          <div
            className="bubble-pop relative w-56 rounded-2xl bg-white border border-green-200"
            style={{
              pointerEvents: 'all',
              transformOrigin: 'bottom right',
              boxShadow: '0 8px 32px rgba(0,0,0,0.13), 0 2px 8px rgba(34,197,94,0.18)',
            }}
            role="dialog"
            aria-live="polite"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] font-bold text-green-700">Career Tip</span>
              </div>
              <button
                onClick={closeBubble}
                aria-label="Close"
                className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <X className="w-3 h-3 text-gray-400" />
              </button>
            </div>

            {/* Tip */}
            <div className="px-3 pb-2 min-h-[52px]">
              <p key={tipIndex} className="tip-slide text-[12px] text-gray-700 leading-relaxed">
                💡 {CAREER_TIPS[tipIndex]}
              </p>
            </div>

            {/* Counter + Next */}
            <div className="flex items-center gap-2 px-3 pb-3">
              <span className="text-[10px] text-gray-400 flex-1">{tipIndex + 1} / {CAREER_TIPS.length}</span>
              <button
                onClick={nextTip}
                className="flex items-center gap-1 px-3 h-7 bg-green-500 hover:bg-green-600 active:scale-95 text-white rounded-lg text-[11px] font-semibold transition-all"
              >
                Next <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* Bubble tail */}
            <div
              aria-hidden="true"
              className="absolute -bottom-[7px] right-10 w-3.5 h-3.5 bg-white border-r border-b border-green-200 rotate-45"
            />
          </div>
        )}

        {/* Fox Avatar Button */}
        <div style={{ pointerEvents: 'all' }} className="flex flex-col items-center">
          <motion.button
            onClick={handleClick}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            aria-label={open ? 'Close tip' : 'Get a career tip'}
            aria-expanded={open}
            className="relative focus:outline-none"
            style={{ transformOrigin: 'bottom center' }}
            initial={false}
            animate={{ 
              scale: hovered ? 1.08 : 1,
              translateY: hovered ? -12 : 0
            }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              animate={!hovered
                ? { scale: [1, 1.02, 1] }
                : {}
              }
              transition={!hovered
                ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                : {}
              }
              style={{ filter: 'drop-shadow(0 4px 10px rgba(34,197,94,0.25))' }}
            >
              <img
                src={hovered || isHappy ? FOX_ACTIVE_URL : FOX_LEAN_URL}
                alt="Career Fox Mentor"
                style={{
                  width: 76,
                  height: 76,
                  objectFit: 'contain',
                  background: 'transparent',
                }}
              />
            </motion.div>
          </motion.button>

          {/* "Tap me" label — below the fox, moves with it */}
          <AnimatePresence>
            {hovered && !open && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: -12 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                className="px-2 py-0.5 bg-white border border-green-200 rounded-full shadow-sm text-[10px] font-semibold text-green-700 pointer-events-none whitespace-nowrap"
              >
                Tap me! 👆
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}