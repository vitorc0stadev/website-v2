import { describe, expect, it } from 'vitest';

import { socials } from '@/shared/config/socials';
import { buildPersonJsonLd, serializeJsonLd } from '@/shared/lib/person-json-ld';

describe('person JSON-LD', () => {
  it('builds locale-specific job titles and social sameAs', () => {
    const en = buildPersonJsonLd('en-US');
    const pt = buildPersonJsonLd('pt-BR');

    expect(en.jobTitle).toBe('Front-end Developer');
    expect(pt.jobTitle).toBe('Desenvolvedor Front-end');
    expect(en.email).toBe(socials.email);
    expect(en.sameAs).toEqual([
      socials.instagram,
      socials.linkedin,
      socials.behance,
      socials.github,
      socials.whatsapp,
    ]);
  });

  it('escapes angle brackets for safe script embedding', () => {
    const payload = buildPersonJsonLd('en-US');
    payload.name = 'Vitor <Costa>';
    expect(serializeJsonLd(payload)).toContain('\\u003c');
    expect(serializeJsonLd(payload)).not.toContain('<Costa>');
  });
});
