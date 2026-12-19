'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import styles from '@/shared/ui/Reveal/Reveal.module.scss';

type RevealProps = {
  delay?: number;
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function Reveal({ delay = 200, as: Component = 'div', className, children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <Component
      ref={ref}
      className={cn(styles.reveal, visible && styles.visible, className)}
      style={{
        transitionDuration: '600ms',
        transitionDelay: `${String(delay)}ms`,
      }}
    >
      {children}
    </Component>
  );
}
