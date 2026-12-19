import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AboutMe } from '@/features/about/components/AboutMe/AboutMe';

import type { ReactNode } from 'react';

const EN_ABOUT = {
  title: 'About me',
  description: [
    "Hello, my name is Vitor, {age} years old, and I'm a Front-End developer from São Vicente/SP with {years} years of experience in the field.",
    'Second paragraph.',
  ],
  occupation: 'Front-end Developer',
} as const;

const PT_ABOUT = {
  title: 'Sobre mim',
  description: [
    'Olá, meu nome é Vitor, tenho {age} anos e sou desenvolvedor Front-End da cidade de São Vicente/SP, com {years} anos de experiência na área.',
    'Segundo parágrafo.',
  ],
  occupation: 'Desenvolvedor Front-end',
} as const;

const { getTranslationsMock } = vi.hoisted(() => ({
  getTranslationsMock: vi.fn(),
}));

vi.mock('next-intl/server', () => ({
  getTranslations: getTranslationsMock,
}));

vi.mock('@/shared/lib/dynamic-facts', () => ({
  getDynamicFacts: () => ({
    age: 26,
    yearsOfExperience: 7,
    yearsRange: '2022 - 2026',
  }),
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

function createTranslator(messages: typeof EN_ABOUT | typeof PT_ABOUT) {
  return (key: string, values?: Record<string, number>) => {
    if (key === 'title') {
      return messages.title;
    }
    if (key === 'occupation') {
      return messages.occupation;
    }
    if (key === 'description.0') {
      const template = messages.description[0];
      if (!values) {
        return template;
      }
      return template
        .replaceAll('{age}', String(values.age))
        .replaceAll('{years}', String(values.years));
    }
    if (key === 'description.1') {
      return messages.description[1];
    }
    return key;
  };
}

async function renderAboutMe() {
  const view = render(await AboutMe());
  return view;
}

describe('AboutMe', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders frozen root selectors and social rel attributes', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator(EN_ABOUT));
    const { unmount } = await renderAboutMe();

    const section = screen.getByTestId('about');
    expect(section).toHaveAttribute('id', 'aboutme');
    expect(section).not.toHaveAttribute('data-placeholder');

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveAttribute('target', '_blank');
    }

    unmount();
  });

  it('interpolates en-US age and experience for a fixed December 2026 date', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator(EN_ABOUT));
    const { unmount } = await renderAboutMe();

    expect(screen.getByTestId('about')).toHaveTextContent('26 years old');
    expect(screen.getByTestId('about')).toHaveTextContent('7 years of experience');

    unmount();
  });

  it('interpolates pt-BR age and experience for a fixed December 2026 date', async () => {
    getTranslationsMock.mockResolvedValue(createTranslator(PT_ABOUT));
    const { unmount } = await renderAboutMe();

    expect(screen.getByTestId('about')).toHaveTextContent('26 anos');
    expect(screen.getByTestId('about')).toHaveTextContent('7 anos de experiência');

    unmount();
  });
});
