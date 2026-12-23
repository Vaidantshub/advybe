import React from 'react';

interface AdVybeLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

export const AdVybeLogo: React.FC<AdVybeLogoProps> = ({
  variant = 'light',
  showWordmark = true,
  className = '',
}) => {
  const fg = variant === 'dark' ? '#171717' : '#F5F4F0';
  const markBg = variant === 'dark' ? '#171817' : '#F5F4F0';
  const markGlyph = variant === 'dark' ? '#F5F4F0' : '#090A0B';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill={markBg} />
        <path
          d="M18 46L30.5 16H35.5L48 46H41.6L38.7 38.6H27.3L24.4 46H18ZM29.3 33.4H36.7L33 23.8L29.3 33.4Z"
          fill={markGlyph}
        />
        <circle cx="48" cy="17" r="5" fill="#FF6338" />
      </svg>
      {showWordmark && (
        <span
          className="font-display text-lg font-semibold tracking-[-0.03em]"
          style={{ color: fg }}
        >
          AdVybe<span className="text-[#FF6338]">.</span>
        </span>
      )}
    </span>
  );
};
