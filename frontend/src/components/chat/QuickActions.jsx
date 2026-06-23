import React from 'react';
import { motion } from 'framer-motion';

export default function QuickActions({ buttons, onSelect }) {
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Quick Questions</p>
      <div className="flex flex-wrap gap-1.5">
        {buttons.map((btn, i) => (
          <motion.button
            key={btn}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(btn)}
            className="px-3 py-1.5 text-xs font-medium bg-card border border-border rounded-full hover:border-primary/30 hover:bg-accent/50 transition-colors text-left"
          >
            {btn}
          </motion.button>
        ))}
      </div>
    </div>
  );
}