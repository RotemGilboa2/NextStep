import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Hebrew messages for stage completion
const STAGE_MESSAGES = {
  1: { title: 'Great job!', message: 'You completed this stage and unlocked the next step.' },
  2: { title: 'Great job!', message: 'You completed this stage and unlocked the next step.' },
  3: { title: 'Congratulations!', message: 'You completed the full NextStep journey.' },
  all: { title: 'Congratulations!', message: 'You completed the full NextStep journey.' },
};

export default function StageCelebrationModal({ stageNum, stages, onClose }) {
  const isAll = stageNum === 'all';
  const stage = isAll ? null : stages.find(s => s.num === stageNum);
  const nextStage = isAll ? null : stages.find(s => s.num === stageNum + 1);
  
  // Get Hebrew message
  const messageData = STAGE_MESSAGES[stageNum] || STAGE_MESSAGES.all;

  // Simple confetti using CSS animations
  const confettiColors = ['#22c55e', '#16a34a', '#ffffff', '#86efac', '#4ade80', '#bbf7d0'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
    >
      {/* Confetti particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-sm"
            style={{
              backgroundColor: confettiColors[i % confettiColors.length],
              left: `${Math.random() * 100}%`,
              top: '-10px',
              rotate: Math.random() * 360,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [(Math.random() - 0.5) * 200],
              rotate: [0, Math.random() * 720 - 360],
              opacity: [1, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.8,
              ease: 'easeIn',
            }}
          />
        ))}
      </div>

      {/* Modal card */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="relative bg-card border border-primary/20 rounded-3xl shadow-2xl shadow-primary/10 p-8 max-w-sm w-full text-center overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

        {/* Trophy / success icon */}
        <motion.div
          animate={{ rotate: [0, -8, 8, -8, 8, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-6xl mb-5 flex justify-center"
        >
          {isAll ? (
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-xl shadow-amber-400/30">
              <Trophy className="w-12 h-12 text-white" />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-xl shadow-primary/30 relative">
              <span className="text-4xl">{stage?.emoji || '🎉'}</span>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center shadow-lg"
              >
                <Star className="w-4 h-4 text-white fill-white" />
              </motion.div>
            </div>
          )}
        </motion.div>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-4">
          {[0, 0.1, 0.2].map((delay, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + delay, type: 'spring' }}
            >
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
            {messageData?.title || 'Great job!'}
          </h2>

          <p className="text-muted-foreground text-sm leading-relaxed mb-2">
            {messageData?.message || 'You completed this stage and unlocked the next step.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-6"
        >
          <Button
            onClick={onClose}
            className="w-full h-12 rounded-2xl text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 gap-2"
          >
            <>Back to map <ArrowRight className="w-4 h-4" /></>
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}