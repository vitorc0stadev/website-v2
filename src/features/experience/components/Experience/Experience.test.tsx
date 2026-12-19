import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Experience } from '@/features/experience/components/Experience/Experience';
import { type Job } from '@/features/experience/model/experience.types';

import type { ReactNode } from 'react';

const EN_JOBS = [
  {
    company: 'TotalPass Brasil',
    img: 'tp.png',
    period: 'Jan. 2022 - Present',
    occupation: 'Front-End Engineer',
    functions: ['• Website layout creation and maintenance;'],
  },
  {
    company: 'Nerau CX',
    img: 'nerau.png',
    period: 'Oct. 2020 - Dec. 2021',
    occupation: 'Front-End Developer',
    functions: ['• Development of the e-commerce Front-end;'],
  },
  {
    company: 'Triad Productivity Solutions',
    img: 'triad.png',
    period: 'Aug. 2019 - Apr. 2021',
    occupation: 'Web Designer',
    functions: ['• Coding and development of website;'],
  },
] as const;

const PT_JOBS = [
  {
    company: 'TotalPass Brasil',
    img: 'tp.png',
    period: 'Jan. 2022 - até o momento',
    occupation: 'Front-End Engineer',
    functions: ['• Criação e manutenção de layout de websites;'],
  },
  {
    company: 'Nerau CX',
    img: 'nerau.png',
    period: 'Out. 2020 - Dez. 2021',
    occupation: 'Desenvolvedor Front-End',
    functions: ['• Desenvolvimento do Front-end de e-commerces;'],
  },
  {
    company: 'Triad Productivity Solutions',
    img: 'triad.png',
    period: 'Ago. 2019 - Abr. 2021',
    occupation: 'Web Designer',
    functions: ['• Codificação e desenvolvimento de telas de websites;'],
  },
] as const;

const { getTranslationsMock } = vi.hoisted(() => ({
  getTranslationsMock: vi.fn(),
}));

vi.mock('next-intl/server', () => ({
  getTranslations: getTranslationsMock,
}));

vi.mock('next/image', () => ({
  default: ({
    alt,
    width,
    height,
    title,
  }: {
    alt: string;
    width: number;
    height: number;
    title?: string;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test double for next/image
    <img alt={alt} width={width} height={height} title={title} />
  ),
}));

vi.mock('@/shared/ui/Reveal/Reveal', () => ({
  Reveal: ({
    as: Component = 'div',
    children,
    className,
    ...rest
  }: {
    as?: keyof HTMLElementTagNameMap;
    children: ReactNode;
    className?: string;
    delay?: number;
  } & Record<string, unknown>) => (
    <Component className={className} {...rest}>
      {children}
    </Component>
  ),
}));

function createTranslator(title: string, jobs: readonly Job[]) {
  const t = Object.assign(
    (key: string) => {
      if (key === 'title') {
        return title;
      }
      throw new Error(`Missing message: experience.${key}`);
    },
    {
      raw: (key: string) => {
        if (key === 'jobs') {
          return jobs;
        }
        throw new Error(`Missing raw message: experience.${key}`);
      },
    },
  );

  return t;
}

describe('Experience', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders three en-US cards with correct first/last position classes', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator('professional experience', EN_JOBS));

    const { unmount } = render(await Experience());

    const section = screen.getByTestId('experience');
    expect(section).toHaveAttribute('id', 'experience');
    expect(section).not.toHaveAttribute('data-placeholder');

    expect(
      screen.getByRole('heading', { level: 2, name: 'professional experience' }),
    ).toBeInTheDocument();

    const cards = screen.getAllByTestId('experience-card');
    expect(cards).toHaveLength(3);
    expect(cards[0]).toHaveAttribute('data-position', 'top');
    expect(cards[1]).toHaveAttribute('data-position', 'middle');
    expect(cards[2]).toHaveAttribute('data-position', 'bottom');

    expect(screen.getByText('Jan. 2022 - Present')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Front-End Developer' }),
    ).toBeInTheDocument();

    unmount();
  });

  it('renders three pt-BR cards with localized copy', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator('experiência profissional', PT_JOBS));

    const { unmount } = render(await Experience());

    expect(
      screen.getByRole('heading', { level: 2, name: 'experiência profissional' }),
    ).toBeInTheDocument();

    const cards = screen.getAllByTestId('experience-card');
    expect(cards).toHaveLength(3);
    expect(cards[0]).toHaveAttribute('data-position', 'top');
    expect(cards[2]).toHaveAttribute('data-position', 'bottom');

    expect(screen.getByText('Jan. 2022 - até o momento')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Desenvolvedor Front-End' }),
    ).toBeInTheDocument();

    unmount();
  });
});
