'use client';

import { useCallback, useState, type ElementType, type MouseEvent, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import styles from '@/shared/ui/Ripple/Ripple.module.scss';

type RippleItem = {
  id: number;
  x: number;
  y: number;
  size: number;
};

type RippleProps = {
  as?: ElementType;
  className?: string | undefined;
  children: ReactNode;
  onClick?: ((event: MouseEvent<HTMLElement>) => void) | undefined;
} & Record<string, unknown>;

export function Ripple({
  as: Component = 'div',
  className,
  children,
  onClick,
  ...rest
}: RippleProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;
      const id = Date.now();

      setRipples((current) => [...current, { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 400);

      onClick?.(event);
    },
    [onClick],
  );

  return (
    <Component className={cn(styles.root, className)} onClick={handleClick} {...rest}>
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{
            width: ripple.size,
            height: ripple.size,
            left: ripple.x,
            top: ripple.y,
          }}
        />
      ))}
    </Component>
  );
}
