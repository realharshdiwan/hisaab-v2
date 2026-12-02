interface HisaabLogoProps {
  size?: number;
  className?: string;
}

export function HisaabLogo({ size = 28, className = '' }: HisaabLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="512" height="512" rx="124" fill="#111111" />
      <path
        d="M168 144H344"
        stroke="#FAFAF9"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <path
        d="M168 212H344"
        stroke="#22C55E"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <path
        d="M224 144C276 144 300 176 300 214C300 256 268 286 214 286H176L312 392"
        stroke="#FAFAF9"
        strokeWidth="38"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
