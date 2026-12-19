import Image, { type StaticImageData } from 'next/image';

import { cn } from '@/shared/lib/cn';

// Co-located CSS module: boundaries classifies *.module.scss as `feature`, which
// feature-public cannot import without a foundation allowlist update.
// eslint-disable-next-line boundaries/element-types -- see comment above
import styles from './SkillCard.module.scss';

import type { CSSProperties } from 'react';

type SkillCardProps = {
  alt: string;
  image: StaticImageData;
  hoverColor: string;
  width: number;
  height: number;
  className?: string;
};

export function SkillCard({ alt, image, hoverColor, width, height, className }: SkillCardProps) {
  const hoverStyle = {
    '--hovercolor': hoverColor,
  } as CSSProperties;

  return (
    <div
      className={cn(
        styles.root,
        'relative flex items-center rounded bg-white p-1 shadow-sm dark:bg-black-2',
        className,
      )}
      style={hoverStyle}
      data-testid="skill-card"
    >
      <picture className="flex items-center justify-center rounded-full">
        <Image
          src={image}
          alt={alt}
          title={alt}
          width={width}
          height={height}
          // Keep original PNG pixels; optimizer resampling drifts from legacy <img>.
          unoptimized
        />
      </picture>
    </div>
  );
}
