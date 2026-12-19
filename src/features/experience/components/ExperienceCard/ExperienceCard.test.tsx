import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ExperienceCard } from '@/features/experience/components/ExperienceCard/ExperienceCard';
import { type Job } from '@/features/experience/model/experience.types';

import type { ReactNode } from 'react';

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

const job: Job = {
  company: 'TotalPass Brasil',
  img: 'tp.png',
  period: 'Jan. 2022 - Present',
  occupation: 'Front-End Engineer',
  functions: [
    '• Website layout creation and maintenance;',
    '• Analysis of potential projects to implement and improve company processes.',
  ],
};

describe('ExperienceCard', () => {
  it('renders company logo, period, occupation and functions', () => {
    render(<ExperienceCard job={job} position="top" />);

    const card = screen.getByTestId('experience-card');
    expect(card).toHaveAttribute('data-position', 'top');

    expect(screen.getByRole('img', { name: 'TotalPass Brasil' })).toHaveAttribute(
      'title',
      'TotalPass Brasil',
    );
    expect(screen.getByText('TotalPass Brasil')).toBeInTheDocument();
    expect(screen.getByText('Jan. 2022 - Present')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Front-End Engineer' }),
    ).toBeInTheDocument();
    expect(screen.getByText('• Website layout creation and maintenance;')).toBeInTheDocument();
  });
});
