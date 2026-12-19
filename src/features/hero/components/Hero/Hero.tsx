import { PLACEHOLDER_LABEL } from '@/shared/lib/placeholder-label';

/**
 * Temporary heights match legacy hero so sibling section screenshots share the
 * same fractional viewport Y as committed baselines (80vh below lg; ~488px at lg+).
 * Replaced when the Hero feature lands.
 */
export function Hero() {
  return (
    <section data-testid="hero" data-placeholder="true" className="hero h-[80vh] lg:h-[488.3125px]">
      {PLACEHOLDER_LABEL}
    </section>
  );
}
