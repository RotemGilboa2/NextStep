import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export default function TreasureChest({ isCompleted }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, type: 'spring' }}
      className="flex flex-col items-center"
    >
      <motion.div
        animate={isCompleted ? {
          scale: [1, 1.1, 1],
          rotate: [0, -5, 5, -5, 0],
        } : { y: [0, -4, 0] }}
        transition={isCompleted 
          ? { duration: 0.6, repeat: 2 }
          : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`
          w-12 h-12 rounded-xl flex items-center justify-center
          ${isCompleted 
            ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg shadow-amber-500/30' 
            : 'bg-muted border-2 border-dashed border-border'
          }
        `}
      >
        {isCompleted ? (
          <Trophy className="w-6 h-6 text-white" />
        ) : (
          <Trophy className="w-5 h-5 text-muted-foreground" />
        )}
      </motion.div>
      <p className={`text-[10px] font-semibold mt-1 ${isCompleted ? 'text-amber-600' : 'text-muted-foreground'}`}>
        {isCompleted ? 'Complete!' : 'Finish all stages'}
      </p>
    </motion.div>
  );
}