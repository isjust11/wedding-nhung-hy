'use client';

import { motion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'li';
};

/** Fade-up when a content block scrolls into view. Respects root `MotionConfig`. */
export default function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  style,
  as = 'div',
}: RevealProps) {
  if (as === 'li') {
    return (
      <motion.li
        className={className}
        style={style}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.85, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
