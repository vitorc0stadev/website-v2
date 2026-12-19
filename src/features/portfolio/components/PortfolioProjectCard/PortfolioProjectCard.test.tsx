import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { PortfolioProjectCard } from '@/features/portfolio/components/PortfolioProjectCard/PortfolioProjectCard';

import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

vi.mock('next/image', () => ({
  default: ({ alt, width, height }: { alt: string; width: number; height: number }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test double for next/image
    <img alt={alt} width={width} height={height} />
  ),
}));

vi.mock('@/shared/ui/Ripple/Ripple', () => ({
  Ripple: ({
    as: Component = 'div',
    children,
    className,
    ...rest
  }: {
    as?: keyof HTMLElementTagNameMap;
    children: ReactNode;
    className?: string;
  } & Record<string, unknown>) => (
    <Component className={className} {...rest}>
      {children}
    </Component>
  ),
}));

const image = {
  src: '/test.svg',
  width: 217,
  height: 40,
} as StaticImageData;

describe('PortfolioProjectCard', () => {
  it('renders an external project link with noopener noreferrer', () => {
    render(
      <PortfolioProjectCard
        href="https://imobillenegocios.com.br/"
        title="Imobille"
        description="Requirements gathering"
        category="Professional"
        tag="e-commerce"
        image={image}
        imageAlt="Imobille"
      />,
    );

    const link = screen.getByRole('link', { name: /Imobille/i });
    expect(link).toHaveAttribute('href', 'https://imobillenegocios.com.br/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('data-testid', 'portfolio-card');
    expect(screen.getByText('e-commerce')).toBeInTheDocument();
    expect(screen.getByText('Professional')).toBeInTheDocument();
  });
});
