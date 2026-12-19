'use client';

import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

export function SiteHeader() {
  return (
    <header data-testid="site-header" data-placeholder="true">
      {PLACEHOLDER_LABEL}
    </header>
  );
}
