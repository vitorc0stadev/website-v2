type MenuAlt3IconProps = {
  width?: number | string;
  className?: string;
  color?: string;
};

export function MenuAlt3Icon({ width = 24, className, color = 'currentColor' }: MenuAlt3IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke={color}
      width={width}
      height={width}
      className={className}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16m-7 6h7"
      />
    </svg>
  );
}
