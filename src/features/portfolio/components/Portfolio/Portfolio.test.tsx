import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Portfolio } from '@/features/portfolio/components/Portfolio/Portfolio';
import { portfolioProjects } from '@/features/portfolio/model/projects';

import type { ReactNode } from 'react';

const EN_PORTFOLIO = {
  title: 'portfolio',
  projects: {
    imb: {
      description: 'Requirements gathering, creation of the Front-end part and API integration.',
      category: 'Professional',
    },
    zinco: {
      description: 'Front-end creation and integration with a PWA creation tool.',
      category: 'Professional',
    },
    mv: {
      description: 'Front-end creation and integration with a PWA creation tool.',
      category: 'Professional',
    },
    efs: {
      description: 'Front-end creation and integration with a PWA creation tool.',
      category: 'Professional',
    },
    scl: {
      description: 'Front-end creation and integration with a PWA creation tool.',
      category: 'Professional',
    },
  },
} as const;

const { getTranslationsMock } = vi.hoisted(() => ({
  getTranslationsMock: vi.fn(),
}));

vi.mock('next-intl/server', () => ({
  getTranslations: getTranslationsMock,
}));

vi.mock('next/image', () => ({
  default: ({ alt, width, height }: { alt: string; width: number; height: number }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test double for next/image
    <img alt={alt} width={width} height={height} />
  ),
}));

vi.mock('@/shared/ui/Reveal/Reveal', () => ({
  Reveal: ({
    as: Component = 'div',
    children,
    className,
  }: {
    as?: keyof HTMLElementTagNameMap;
    children: ReactNode;
    className?: string;
    delay?: number;
  }) => <Component className={className}>{children}</Component>,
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

function createTranslator(messages: typeof EN_PORTFOLIO) {
  return (key: string) => {
    if (key === 'title') {
      return messages.title;
    }

    const projectMatch = /^projects\.(imb|zinco|mv|efs|scl)\.(description|category)$/.exec(key);
    if (projectMatch) {
      const projectKey = projectMatch[1] as keyof typeof messages.projects;
      const field = projectMatch[2] as 'description' | 'category';
      return messages.projects[projectKey][field];
    }

    return key;
  };
}

async function renderPortfolio() {
  return render(await Portfolio());
}

describe('Portfolio', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders frozen root selectors, five cards from model, and link rel attributes', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator(EN_PORTFOLIO));
    const { unmount } = await renderPortfolio();

    const section = screen.getByTestId('portfolio');
    expect(section).toHaveAttribute('id', 'portfolio');
    expect(section).not.toHaveAttribute('data-placeholder');
    expect(section).toHaveTextContent('portfolio');

    const cards = screen.getAllByTestId('portfolio-card');
    expect(cards).toHaveLength(portfolioProjects.length);
    expect(cards).toHaveLength(5);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(5);

    for (const [index, link] of links.entries()) {
      const project = portfolioProjects[index];
      expect(project).toBeDefined();
      expect(link).toHaveAttribute('href', project?.link);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    unmount();
  });
});
