'use client';

import { motion, useScroll, useMotionValueEvent, MotionConfig } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useRef } from 'react';

export default function MotionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}

export function SlideFadeDirectionWithExit({ children, index = 0 }: { children: React.ReactNode; index?: number }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: false });
  const { scrollY } = useScroll();
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('down');
  const prevY = useRef(0);

  useMotionValueEvent(scrollY, 'change', (current) => {
    setScrollDir(current > prevY.current ? 'down' : 'up');
    prevY.current = current;
  });

  const variants = {
    hidden: { opacity: 0, y: scrollDir === 'down' ? 20 : -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? 'visible' : 'hidden'}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
        delay: 0.02 * index,
      }}
      className="transition-shadow duration-300"
    >
      {children}
    </motion.div>
  );
}
