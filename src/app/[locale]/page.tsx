import { setRequestLocale } from 'next-intl/server';

import { AboutMe } from '@/features/about/components/AboutMe/AboutMe';
import { Experience } from '@/features/experience/components/Experience/Experience';
import { Hero } from '@/features/hero/components/Hero/Hero';
import { Portfolio } from '@/features/portfolio/components/Portfolio/Portfolio';
import { Skills } from '@/features/skills/components/Skills/Skills';
import { SiteFooter } from '@/widgets/site-footer/components/SiteFooter/SiteFooter';
import { SiteHeader } from '@/widgets/site-header/components/SiteHeader/SiteHeader';

export const revalidate = 86400;

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <SiteHeader />
      <main className="home">
        <Hero />
        <AboutMe />
        <Skills />
        <Portfolio />
        <Experience />
        <SiteFooter />
      </main>
    </>
  );
}
