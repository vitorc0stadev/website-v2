import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SkillCard } from '@/features/skills/components/SkillCard/SkillCard';
import { DEV_WEB_SKILLS } from '@/features/skills/model/skills';

describe('SkillCard', () => {
  it('renders the skill image with alt/title and hover CSS variable', () => {
    const skill = DEV_WEB_SKILLS[0];
    if (!skill) {
      throw new Error('expected html skill');
    }

    render(
      <SkillCard
        alt={skill.alt}
        image={skill.image}
        hoverColor={skill.hoverColor}
        width={skill.width}
        height={skill.height}
      />,
    );

    const card = screen.getByTestId('skill-card');
    expect(card).toHaveStyle({ '--hovercolor': skill.hoverColor });

    const image = screen.getByRole('img', { name: skill.alt });
    expect(image).toHaveAttribute('title', skill.alt);
    expect(image).toHaveAttribute('width', String(skill.width));
    expect(image).toHaveAttribute('height', String(skill.height));
  });
});
