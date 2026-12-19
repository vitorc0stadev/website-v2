import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Hero } from '@/features/hero/components/Hero/Hero';

const heroMessages = {
  presentation: ['Hi,', 'my name is Vitor,', "I'm a Front-end Dev."],
  welcome: ['HELLO &', 'WELCOME'],
  contact: 'contact me',
  project: {
    title: 'Imobille',
    description: 'Real estate in Balneário Camboriú, Itajaí and Praia Brava',
    textLink: 'access',
  },
} as const;

vi.mock('next-intl/server', () => ({
  getTranslations: vi.fn(() => {
    const t = (key: string): string => {
      const parts = key.split('.');
      let current: unknown = heroMessages;

      for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
          current = (current as Record<string, unknown>)[part];
          continue;
        }
        throw new Error(`Missing message: hero.${key}`);
      }

      if (typeof current !== 'string') {
        throw new Error(`Message is not a string: hero.${key}`);
      }

      return current;
    };

    return Promise.resolve(t);
  }),
}));

describe('Hero', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the three presentation lines, mailto CTA, and external project link with rel', async () => {
    const ui = await Hero();
    render(ui);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hi,');
    expect(screen.getByText('Hi,')).toBeInTheDocument();
    expect(screen.getByText('my name is Vitor,')).toBeInTheDocument();
    expect(screen.getByText("I'm a Front-end Dev.")).toBeInTheDocument();

    const cta = screen.getByRole('link', { name: /contact me/i });
    expect(cta).toHaveAttribute('href', 'mailto:vitorcostacontato588@gmail.com');

    const projectLink = screen.getByRole('link', { name: /access/i });
    expect(projectLink).toHaveAttribute('href', 'https://imobillenegocios.com.br/');
    expect(projectLink).toHaveAttribute('target', '_blank');
    expect(projectLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.getByTestId('hero')).not.toHaveAttribute('data-placeholder');
  });
});
