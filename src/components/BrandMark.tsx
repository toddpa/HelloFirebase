interface BrandMarkProps {
  size?: number;
}

export default function BrandMark({ size = 40 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hf-brand-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#49a35f" />
          <stop offset="55%" stopColor="#204b36" />
          <stop offset="100%" stopColor="#14323f" />
        </linearGradient>
        <linearGradient id="hf-brand-spark" x1="22" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f4fbf6" />
          <stop offset="100%" stopColor="#b8e6c8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#hf-brand-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#ffffff"
        strokeOpacity="0.16"
        strokeWidth="1.5"
      />
      <path
        d="M21 44.5L26.2 18.8C26.5 17.3 28.5 17 29.2 18.3L34.2 27.6L38.6 23.4C39.6 22.5 41.2 23.1 41.4 24.4L44.5 44.5L32.8 50.8C32.3 51.1 31.7 51.1 31.2 50.8L21 44.5Z"
        fill="url(#hf-brand-spark)"
      />
      <path d="M21 44.5L34.2 27.6L37.4 33.4L21 44.5Z" fill="#14323f" fillOpacity="0.18" />
    </svg>
  );
}
