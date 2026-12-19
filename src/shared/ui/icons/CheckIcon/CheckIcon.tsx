type CheckIconProps = {
  width?: number | string;
  className?: string;
  color?: string;
};

export function CheckIcon({ width = 24, className, color = 'currentColor' }: CheckIconProps) {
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
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
