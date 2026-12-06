'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// let initialLoaderCompleted = false;
let initialLoaderCompleted = true;

interface HeroReadyContextValue {
  heroReady: boolean;
  signalHeroReady: () => void;
}

const HeroReadyContext = createContext<HeroReadyContextValue>({
  heroReady: true,
  signalHeroReady: () => {},
});

export function useHeroReady(): HeroReadyContextValue {
  return useContext(HeroReadyContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [heroReady, setHeroReady] = useState(() => initialLoaderCompleted);

  const signalHeroReady = useCallback(() => {
    initialLoaderCompleted = true;
    setHeroReady(true);
  }, []);

  return (
    <HeroReadyContext.Provider value={{ heroReady, signalHeroReady }}>
      <MotionConfig reducedMotion='user'>{children}</MotionConfig>
    </HeroReadyContext.Provider>
  );
}

export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.44, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroHeadlineReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { heroReady } = useHeroReady();

  return (
    <motion.div
      initial={{ opacity: 1, y: 12 }}
      animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 1, y: 12 }}
      transition={{ duration: 0.45, delay: heroReady ? delay : 0, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroBeamReveal({ children, className }: { children: ReactNode; className?: string }) {
  const { heroReady } = useHeroReady();

  return (
    <motion.div
      initial={{ clipPath: 'polygon(0% 48%, 100% 44%, 100% 56%, 0% 52%)' }}
      animate={
        heroReady
          ? { clipPath: 'polygon(0% 36%, 100% 0%, 100% 100%, 0% 64%)' }
          : { clipPath: 'polygon(0% 48%, 100% 44%, 100% 56%, 0% 52%)' }
      }
      transition={{ duration: 0.9, delay: heroReady ? 0.12 : 0, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SkylineRise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
