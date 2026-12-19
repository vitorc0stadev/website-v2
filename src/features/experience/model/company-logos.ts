import nerauLogo from '@/assets/images/companies/nerau.png';
import tpLogo from '@/assets/images/companies/tp.png';
import triadLogo from '@/assets/images/companies/triad.png';

import type { StaticImageData } from 'next/image';

export const companyLogos = {
  tp: tpLogo,
  nerau: nerauLogo,
  triad: triadLogo,
} as const;

export type CompanyLogoKey = keyof typeof companyLogos;

export function resolveCompanyLogo(img: string): StaticImageData {
  const key = img.replace(/\.png$/u, '');

  if (!(key in companyLogos)) {
    throw new Error(`Unknown company logo: ${img}`);
  }

  return companyLogos[key as CompanyLogoKey];
}
