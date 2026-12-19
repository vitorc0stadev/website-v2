type LinkedinIconProps = {
  width?: number | string;
  className?: string;
  color?: string;
};

export function LinkedinIcon({ width = 18, className, color = 'currentColor' }: LinkedinIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 18 18"
      width={width}
      height={width}
      className={className}
      fill="none"
      style={{ color }}
      aria-hidden="true"
    >
      <path
        d="M3 4.5C3.82843 4.5 4.5 3.82843 4.5 3C4.5 2.17157 3.82843 1.5 3 1.5C2.17157 1.5 1.5 2.17157 1.5 3C1.5 3.82843 2.17157 4.5 3 4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 6.75H1.5V16.5H4.5V6.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 16.5H10.5V11.25C10.5 10.4216 11.1716 9.75 12 9.75C12.8285 9.75 13.5 10.4216 13.5 11.25V16.5H16.5V11.25C16.5 8.76473 14.4853 6.75 12 6.75C9.51473 6.75 7.5 8.76473 7.5 11.25V16.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
