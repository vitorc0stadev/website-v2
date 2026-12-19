'use client';

import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

type ThemeToggleProps = {
  id: string;
  className?: string;
};

export function ThemeToggle({ id, className }: ThemeToggleProps) {
  return (
    <button type="button" id={id} className={className} data-placeholder="true">
      {PLACEHOLDER_LABEL}
    </button>
  );
}
