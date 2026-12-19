type ArrowRightIconProps = {
  width?: number | string;
  className?: string;
  color?: string;
};

export function ArrowRightIcon({
  width = 24,
  className,
  color = 'currentColor',
}: ArrowRightIconProps) {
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
        d="M14 5l7 7m0 0l-7 7m7-7H3"
      />
    </svg>
  );
}
