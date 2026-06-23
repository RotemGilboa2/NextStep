import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, Compass, MessageCircle, FileText } from 'lucide-react';

const stageIcons = {
  1: Compass,
  2: MessageCircle,
  3: FileText,
};

export default function MapStageNode({ stage, isCompleted, isUnlocked, isCurrent, onClick, delay = 0 }) {
  const Icon = stageIcons[stage.num] || Compass;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22, delay }}
      className="flex flex-col items-center gap-2.5"
    >
      <motion.button
        onClick={onClick}
        disabled={!isUnlocked}
        whileHover={isUnlocked ? { scale: 1.07, y: -3 } : {}}
        whileTap={isUnlocked ? { scale: 0.92 } : {}}
        className="relative focus:outline-none"
        style={{ transformOrigin: 'center' }}
      >
        {/* Pulse rings for current/active stage */}
        {isCurrent && (
          <>
            <motion.div
              className="absolute rounded-full border-2 border-green-400"
              style={{ inset: -10 }}
              animate={{ scale: [1, 1.22, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute rounded-full border border-green-300"
              style={{ inset: -18 }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            />
          </>
        )}

        {/* 3D button: completed */}
        {isCompleted && (
          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: 72, height: 72,
              background: 'linear-gradient(145deg, #4ade80, #16a34a)',
              boxShadow: '0 7px 0 #15803d, 0 10px 20px rgba(22,163,74,0.40), inset 0 1px 0 rgba(255,255,255,0.25)',
            }}
          >
            {/* Top shine */}
            <div className="absolute top-2 left-3 right-3 h-3 rounded-full bg-white/20" />
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
            >
              <Check className="w-9 h-9 text-white" strokeWidth={3.5} />
            </motion.div>
          </div>
        )}

        {/* 3D button: current/active */}
        {!isCompleted && isCurrent && (
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: 72, height: 72,
              background: 'linear-gradient(145deg, #ffffff, #f0fdf4)',
              border: '3px solid #22c55e',
              boxShadow: '0 7px 0 #16a34a, 0 10px 24px rgba(34,197,94,0.35), inset 0 1px 0 rgba(255,255,255,0.9)',
            }}
          >
            <div className="absolute top-2 left-3 right-3 h-3 rounded-full bg-white/60" />
            <Icon className="w-8 h-8 text-green-500" />
          </motion.div>
        )}

        {/* 3D button: unlocked but not current */}
        {!isCompleted && !isCurrent && isUnlocked && (
          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: 72, height: 72,
              background: 'linear-gradient(145deg, #f9fafb, #f3f4f6)',
              border: '2px solid #e5e7eb',
              boxShadow: '0 6px 0 #d1d5db, 0 8px 16px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.8)',
            }}
          >
            <div className="absolute top-2 left-3 right-3 h-3 rounded-full bg-white/50" />
            <Icon className="w-8 h-8 text-gray-400" />
          </div>
        )}

        {/* 3D button: locked */}
        {!isUnlocked && (
          <div
            className="relative flex items-center justify-center rounded-full opacity-50"
            style={{
              width: 72, height: 72,
              background: 'linear-gradient(145deg, #f3f4f6, #e5e7eb)',
              border: '2px solid #d1d5db',
              boxShadow: '0 5px 0 #9ca3af, 0 6px 12px rgba(0,0,0,0.08)',
            }}
          >
            <Lock className="w-7 h-7 text-gray-400" />
          </div>
        )}

        {/* Stage number badge */}
        <div
          className="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shadow-md"
          style={{
            background: isCompleted ? '#ffffff' : isCurrent ? '#22c55e' : '#9ca3af',
            color: isCompleted ? '#16a34a' : '#ffffff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}
        >
          {stage.num}
        </div>
      </motion.button>

      {/* Label */}
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.2 }}
        className="text-center"
      >
        <p className={`text-[12px] font-bold leading-tight ${
          isCompleted ? 'text-gray-900' :
          isCurrent ? 'text-gray-900' :
          'text-gray-400'
        }`}>
          {stage.title}
        </p>
        <p className={`text-[10px] mt-0.5 font-semibold ${
          isCompleted ? 'text-gray-600' :
          isCurrent ? 'text-gray-600' :
          'text-gray-400'
        }`}>
          {isCompleted ? '✓ Completed' : isCurrent ? '● Active now' : isUnlocked ? stage.subtitle : '🔒 Locked'}
        </p>
      </motion.div>
    </motion.div>
  );
}