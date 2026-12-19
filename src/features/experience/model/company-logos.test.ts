import { describe, expect, it } from 'vitest';

import { companyLogos, resolveCompanyLogo } from '@/features/experience/model/company-logos';

describe('company-logos', () => {
  it('resolves known logo filenames', () => {
    expect(resolveCompanyLogo('tp.png')).toBe(companyLogos.tp);
    expect(resolveCompanyLogo('nerau.png')).toBe(companyLogos.nerau);
    expect(resolveCompanyLogo('triad.png')).toBe(companyLogos.triad);
  });

  it('throws for unknown logos', () => {
    expect(() => resolveCompanyLogo('missing.png')).toThrow(/Unknown company logo/i);
  });
});
