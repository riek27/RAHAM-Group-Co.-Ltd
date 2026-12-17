// components/admin/LogoMark.tsx
export default function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="rg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6C453" />
          <stop offset="1" stopColor="#D97A06" />
        </linearGradient>
      </defs>
      <rect
        x="6" y="6" width="36" height="36" rx="10"
        transform="rotate(45 24 24)"
        fill="none" stroke="url(#rg-gold)" strokeWidth="2"
      />
      <rect
        x="11" y="11" width="26" height="26" rx="7"
        transform="rotate(45 24 24)"
        fill="rgba(242,178,62,0.08)"
        stroke="rgba(242,178,62,0.35)" strokeWidth="1"
      />
      <text
        x="24" y="30.5" textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="20" fontWeight="700" fill="url(#rg-gold)"
      >
        R
      </text>
    </svg>
  );
}