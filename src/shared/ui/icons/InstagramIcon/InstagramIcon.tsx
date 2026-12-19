type InstagramIconProps = {
  width?: number | string;
  className?: string;
  color?: string;
};

export function InstagramIcon({
  width = 18,
  className,
  color = 'currentColor',
}: InstagramIconProps) {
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
        d="M1.5 4.5C1.5 2.84315 2.84315 1.5 4.5 1.5H13.5C15.1568 1.5 16.5 2.84315 16.5 4.5V13.5C16.5 15.1568 15.1568 16.5 13.5 16.5H4.5C2.84315 16.5 1.5 15.1568 1.5 13.5V4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.00008 12.3334C10.841 12.3334 12.3334 10.841 12.3334 9.00008C12.3334 7.15913 10.841 5.66675 9.00008 5.66675C7.15913 5.66675 5.66675 7.15913 5.66675 9.00008C5.66675 10.841 7.15913 12.3334 9.00008 12.3334Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 4.5186V4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
