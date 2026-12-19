import aeImage from '@/assets/images/skills/ae.png';
import bootstrapImage from '@/assets/images/skills/bootstrap.png';
import cssImage from '@/assets/images/skills/css.png';
import figmaImage from '@/assets/images/skills/figma.png';
import gitImage from '@/assets/images/skills/git.png';
import githubImage from '@/assets/images/skills/github.png';
import htmlImage from '@/assets/images/skills/html.png';
import jsImage from '@/assets/images/skills/js.png';
import nuxtImage from '@/assets/images/skills/nuxt.png';
import prImage from '@/assets/images/skills/pr.png';
import psImage from '@/assets/images/skills/ps.png';
import sassImage from '@/assets/images/skills/sass.png';
import seoImage from '@/assets/images/skills/seo.png';
import tailwindImage from '@/assets/images/skills/tailwind.png';
import vueImage from '@/assets/images/skills/vue.png';
import webpackImage from '@/assets/images/skills/webpack.png';
import wpImage from '@/assets/images/skills/wp.png';
import xdImage from '@/assets/images/skills/xd.png';

import type { StaticImageData } from 'next/image';

export type Skill = {
  id: string;
  alt: string;
  image: StaticImageData;
  hoverColor: string;
  delay: number;
  width: number;
  height: number;
};

export const DEV_WEB_SKILLS: readonly Skill[] = [
  {
    id: 'html',
    alt: 'HTML',
    image: htmlImage,
    hoverColor: 'linear-gradient(180deg, #F15931 0%, #F47933 100%)',
    delay: 200,
    width: 16,
    height: 18,
  },
  {
    id: 'css',
    alt: 'CSS',
    image: cssImage,
    hoverColor: 'linear-gradient(180deg, #007DC6 0%, #008FD5 100%)',
    delay: 300,
    width: 16,
    height: 18,
  },
  {
    id: 'sass',
    alt: 'Sass',
    image: sassImage,
    hoverColor: '#CF649A',
    delay: 400,
    width: 16,
    height: 18,
  },
  {
    id: 'tailwind',
    alt: 'Tailwind',
    image: tailwindImage,
    hoverColor: '#57BEB5',
    delay: 500,
    width: 16,
    height: 18,
  },
  {
    id: 'bootstrap',
    alt: 'Bootstrap',
    image: bootstrapImage,
    hoverColor: '#7952B3',
    delay: 600,
    width: 16,
    height: 18,
  },
  {
    id: 'js',
    alt: 'JavaScript',
    image: jsImage,
    hoverColor: 'linear-gradient(180deg, #F58233 0%, #F99D34 100%)',
    delay: 700,
    width: 16,
    height: 18,
  },
  {
    id: 'vue',
    alt: 'Vue.js',
    image: vueImage,
    hoverColor: 'linear-gradient(180deg, #34495E 0%, #41B883 100%)',
    delay: 800,
    width: 16,
    height: 14,
  },
  {
    id: 'nuxt',
    alt: 'Nuxt.js',
    image: nuxtImage,
    hoverColor: 'linear-gradient(180deg, #34495E 0%, #41B883 100%)',
    delay: 900,
    width: 18,
    height: 14,
  },
  {
    id: 'wp',
    alt: 'WordPress',
    image: wpImage,
    hoverColor: 'linear-gradient(180deg, #21759B 0%, #2392C5 100%)',
    delay: 1000,
    width: 16,
    height: 16,
  },
  {
    id: 'seo',
    alt: 'SEO',
    image: seoImage,
    hoverColor: 'linear-gradient(180deg, #7EA8EB 0%, #5B8AD6 100%)',
    delay: 1100,
    width: 16,
    height: 16,
  },
  {
    id: 'webpack',
    alt: 'Webpack',
    image: webpackImage,
    hoverColor: '#1C78C0',
    delay: 1200,
    width: 16,
    height: 16,
  },
  {
    id: 'git',
    alt: 'Git',
    image: gitImage,
    hoverColor: '#F05033',
    delay: 1300,
    width: 16,
    height: 16,
  },
  {
    id: 'github',
    alt: 'GitHub',
    image: githubImage,
    hoverColor: '#000',
    delay: 1400,
    width: 16,
    height: 16,
  },
] as const;

export const DESIGN_SKILLS: readonly Skill[] = [
  {
    id: 'figma',
    alt: 'Figma',
    image: figmaImage,
    hoverColor: '#F24E1E',
    delay: 200,
    width: 16,
    height: 16,
  },
  {
    id: 'xd',
    alt: 'Adobe XD',
    image: xdImage,
    hoverColor: '#FA3BBF',
    delay: 300,
    width: 16,
    height: 16,
  },
  {
    id: 'ps',
    alt: 'Adobe Photoshop',
    image: psImage,
    hoverColor: '#00C8FF',
    delay: 400,
    width: 16,
    height: 16,
  },
  {
    id: 'ae',
    alt: 'Adobe After Effects',
    image: aeImage,
    hoverColor: '#C98AFB',
    delay: 500,
    width: 16,
    height: 16,
  },
  {
    id: 'pr',
    alt: 'Adobe Premiere',
    image: prImage,
    hoverColor: '#EA77FF',
    delay: 600,
    width: 16,
    height: 16,
  },
] as const;
