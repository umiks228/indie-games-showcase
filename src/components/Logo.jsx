export function LogoMark({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#D9FF43" stroke="#141414" strokeWidth="4" />
      <path
        d="M32 11l5.6 13.4L51 30l-13.4 5.6L32 49l-5.6-13.4L13 30l13.4-5.6L32 11z"
        fill="#FF5B2E"
        stroke="#141414"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="30" r="4.5" fill="#141414" />
    </svg>
  );
}
