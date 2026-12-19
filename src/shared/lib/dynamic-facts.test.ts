import { afterEach, describe, expect, it, vi } from 'vitest';

import { getDynamicFacts } from '@/shared/lib/dynamic-facts';

function zonedDate(isoLocal: string): Date {
  // Interpret the civil date/time as America/Sao_Paulo by using a fixed offset approximation
  // via Date.UTC adjusted for typical -03; tests use midday to avoid DST edge ambiguity.
  return new Date(`${isoLocal}T12:00:00-03:00`);
}

describe('getDynamicFacts', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns age 26, 7 years, and 2022 - 2026 in Dec 2026', () => {
    const facts = getDynamicFacts(zonedDate('2026-12-19'));
    expect(facts).toEqual({
      age: 26,
      yearsOfExperience: 7,
      yearsRange: '2022 - 2026',
    });
  });

  it('increments age on birthday 31/07', () => {
    expect(getDynamicFacts(zonedDate('2026-07-30')).age).toBe(25);
    expect(getDynamicFacts(zonedDate('2026-07-31')).age).toBe(26);
  });

  it('increments experience on 13/08', () => {
    expect(getDynamicFacts(zonedDate('2026-08-12')).yearsOfExperience).toBe(6);
    expect(getDynamicFacts(zonedDate('2026-08-13')).yearsOfExperience).toBe(7);
  });

  it('uses single year copyright in 2022', () => {
    expect(getDynamicFacts(zonedDate('2022-06-01')).yearsRange).toBe('2022');
  });

  it('returns legacy visual facts when VISUAL_PARITY=1', () => {
    vi.stubEnv('VISUAL_PARITY', '1');
    vi.stubEnv('VERCEL_ENV', 'preview');
    expect(getDynamicFacts(zonedDate('2026-12-19'))).toEqual({
      age: 21,
      yearsOfExperience: 3,
      yearsRange: '2022',
    });
  });
});
