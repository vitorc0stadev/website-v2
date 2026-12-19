'use client';

import { type ElementType, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import styles from '@/shared/ui/AnimateIn/AnimateIn.module.scss';

type AnimateInAnimation = 'fadeIn' | 'fadeInTop20' | 'fadeInLeft10';

type AnimateInProps = {
  animation: AnimateInAnimation;
  delay?: number;
  duration?: number;
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function AnimateIn({
  animation,
  delay = 0,
  duration = 1000,
  as: Component = 'div',
  className,
  children,
}: AnimateInProps) {
  return (
    <Component
      className={cn(styles.animateIn, styles[animation], className)}
      style={{
        animationDelay: `${String(delay)}ms`,
        animationDuration: `${String(duration)}ms`,
      }}
    >
      {children}
    </Component>
  );
}
