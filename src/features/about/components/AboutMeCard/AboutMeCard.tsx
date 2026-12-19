import { type ReactNode } from 'react';

import styles from '@/features/about/components/AboutMeCard/AboutMeCard.module.scss';
import { cn } from '@/shared/lib/cn';
import { Ripple } from '@/shared/ui/Ripple/Ripple';

type AboutMeCardProps = {
  href: string;
  text: string;
  className?: string;
  children: ReactNode;
};

export function AboutMeCard({ href, text, className, children }: AboutMeCardProps) {
  return (
    <Ripple
      as="a"
      href={href}
      // Ripple roots use overflow:hidden; keep shadow visible for legacy parity.
      style={{ overflow: 'visible' }}
      className={cn(
        styles.card,
        'about-card flex items-center rounded-md bg-white p-4 text-black shadow-sm transition-all duration-300 dark:bg-gray-300',
        className,
      )}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className={cn(styles.label, 'ml-2 flex font-semibold transition-all duration-300')}>
        {text}
      </span>
    </Ripple>
  );
}
