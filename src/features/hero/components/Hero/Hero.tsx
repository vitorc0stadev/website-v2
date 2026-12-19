import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

export function Hero() {
  return (
    <section data-testid="hero" data-placeholder="true">
      {PLACEHOLDER_LABEL}
    </section>
  );
}
