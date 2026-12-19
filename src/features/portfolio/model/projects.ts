import efsImage from '@/assets/images/projects/efs.svg';
import imbImage from '@/assets/images/projects/imb.svg';
import mvImage from '@/assets/images/projects/mv.svg';
import sclImage from '@/assets/images/projects/scl.svg';
import zincoImage from '@/assets/images/projects/zinco.svg';

import type { StaticImageData } from 'next/image';

export type PortfolioProject = {
  key: 'imb' | 'zinco' | 'mv' | 'efs' | 'scl';
  title: string;
  image: StaticImageData;
  link: string;
  tag: 'e-commerce';
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    key: 'imb',
    title: 'Imobille',
    image: imbImage,
    link: 'https://imobillenegocios.com.br/',
    tag: 'e-commerce',
  },
  {
    key: 'zinco',
    title: 'Zinco',
    image: zincoImage,
    link: 'https://www.zinco.com.br/',
    tag: 'e-commerce',
  },
  {
    key: 'mv',
    title: 'Maria Valentina',
    image: mvImage,
    link: 'https://www.mariavalentina.com.br/',
    tag: 'e-commerce',
  },
  {
    key: 'efs',
    title: 'Esporte Fino Store',
    image: efsImage,
    link: 'https://www.esportefinostore.com.br/',
    tag: 'e-commerce',
  },
  {
    key: 'scl',
    title: 'Scalon',
    image: sclImage,
    link: 'https://www.scalon.com.br/',
    tag: 'e-commerce',
  },
] as const;
