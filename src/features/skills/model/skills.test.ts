import { describe, expect, it } from 'vitest';

import { DESIGN_SKILLS, DEV_WEB_SKILLS } from '@/features/skills/model/skills';

describe('skills model', () => {
  it('keeps 13 web skills in legacy order', () => {
    expect(DEV_WEB_SKILLS).toHaveLength(13);
    expect(DEV_WEB_SKILLS.map((skill) => skill.id)).toEqual([
      'html',
      'css',
      'sass',
      'tailwind',
      'bootstrap',
      'js',
      'vue',
      'nuxt',
      'wp',
      'seo',
      'webpack',
      'git',
      'github',
    ]);
  });

  it('keeps 5 design skills in legacy order', () => {
    expect(DESIGN_SKILLS).toHaveLength(5);
    expect(DESIGN_SKILLS.map((skill) => skill.id)).toEqual(['figma', 'xd', 'ps', 'ae', 'pr']);
  });
});
