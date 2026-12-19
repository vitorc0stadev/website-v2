import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';
import styles from '@/shared/ui/Button/Button.module.scss';

type CommonProps = {
  className?: string;
  children: ReactNode;
  variant?: 'blue';
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles = {
  blue: styles.btnBlue,
} as const;

export function Button({ className, children, variant = 'blue', ...rest }: ButtonProps) {
  const classes = cn(styles.btn, variantStyles[variant], className);

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorRest } = rest;
    return (
      <a className={classes} href={href} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <button type="button" className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
