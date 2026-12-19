'use client';

import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

type LocaleSwitcherProps = {
  className?: string;
};

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  return (
    <div className={className} data-placeholder="true">
      {PLACEHOLDER_LABEL}
    </div>
  );
}
