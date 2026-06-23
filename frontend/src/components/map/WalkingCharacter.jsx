import React from 'react';
import { motion } from 'framer-motion';

/**
 * A small animated character that sits at a given (x, y) position in the SVG viewBox.
 * It has a subtle idle bounce animation.
 */
export default function WalkingCharacter({ x, y, allCompleted }) {
  return (
    <motion.g
      // SVG transform to position the character
      style={{ transformOrigin: `${x}px ${y}px` }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Shadow under character */}
      <ellipse
        cx={x}
        cy={y + 14}
        rx={9}
        ry={3}
        fill="rgba(0,0,0,0.15)"
      />

      {/* Body circle */}
      <circle
        cx={x}
        cy={y}
        r={13}
        fill="hsl(145 63% 42%)"
        stroke="white"
        strokeWidth={2.5}
        filter="url(#charGlow)"
      />

      {/* Face emoji-style */}
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fontSize="13"
        fontFamily="system-ui, sans-serif"
      >
        {allCompleted ? '🎓' : '🧑‍💻'}
      </text>
    </motion.g>
  );
}