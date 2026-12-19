import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AboutMeCard } from '@/features/about/components/AboutMeCard/AboutMeCard';

describe('AboutMeCard', () => {
  it('renders an external link with noopener noreferrer', () => {
    render(
      <AboutMeCard href="https://github.com/vitorc0stadev/" text="GitHub">
        <span>icon</span>
      </AboutMeCard>,
    );

    const link = screen.getByRole('link', { name: /GitHub/i });
    expect(link).toHaveAttribute('href', 'https://github.com/vitorc0stadev/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveClass('about-card');
  });
});
