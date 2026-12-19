import { Ripple } from '@/shared/ui/Ripple/Ripple';

import type { ReactNode } from 'react';

type SocialLinkProps = {
  href: string;
  title: string;
  className?: string;
  children: ReactNode;
};

export function SocialLink({ href, title, className, children }: SocialLinkProps) {
  return (
    <Ripple
      as="a"
      href={href}
      title={title}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </Ripple>
  );
}
