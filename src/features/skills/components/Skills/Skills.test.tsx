import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Skills } from '@/features/skills/components/Skills/Skills';
import { DESIGN_SKILLS, DEV_WEB_SKILLS } from '@/features/skills/model/skills';

vi.stubGlobal(
  'IntersectionObserver',
  class {
    readonly root: Element | null = null;
    readonly rootMargin = '';
    readonly thresholds: readonly number[] = [];

    observe(): void {
      return undefined;
    }

    unobserve(): void {
      return undefined;
    }

    disconnect(): void {
      return undefined;
    }

    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  },
);

const skillsMessages = {
  title: 'skills',
  devWeb: {
    title: 'web development',
    text: 'Languages and tools I have experience with for web development.',
  },
  design: {
    title: 'design',
    text: 'Tools for creating screens, flyers, animated videos.',
  },
} as const;

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(() => {
    const t = (key: string): string => {
      const parts = key.split('.');
      let current: unknown = skillsMessages;

      for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
          current = (current as Record<string, unknown>)[part];
          continue;
        }
        throw new Error(`Missing message: skills.${key}`);
      }

      if (typeof current !== 'string') {
        throw new Error(`Message is not a string: skills.${key}`);
      }

      return current;
    };

    return Promise.resolve(t);
  }),
}));

describe('Skills', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders both columns, 13 + 5 cards, and drops the placeholder flag', async () => {
    const ui = await Skills();
    render(ui);

    const section = screen.getByTestId('skills');
    expect(section).toHaveAttribute('id', 'skills');
    expect(section).not.toHaveAttribute('data-placeholder');

    expect(screen.getByRole('heading', { level: 2, name: 'skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /web development/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /design/i })).toBeInTheDocument();

    const cards = screen.getAllByTestId('skill-card');
    expect(cards).toHaveLength(DEV_WEB_SKILLS.length + DESIGN_SKILLS.length);
    expect(cards).toHaveLength(18);

    expect(screen.getByRole('img', { name: 'HTML' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'GitHub' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Figma' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Adobe Premiere' })).toBeInTheDocument();
  });
});
