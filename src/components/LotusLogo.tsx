interface LotusLogoProps {
  compact?: boolean;
  className?: string;
}

export function LotusLogo({compact = false, className = ''}: LotusLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="skinBalanceGold" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EBD296" />
            <stop offset="50%" stopColor="#C9A45C" />
            <stop offset="100%" stopColor="#9A7632" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="18.5" stroke="url(#skinBalanceGold)" strokeWidth="1" strokeOpacity="0.55" />
        {/* Center lotus petal */}
        <path
          d="M20 7.5C22.9 12 24.4 16.5 24.4 20.6C24.4 24.4 22.5 27.2 20 28.5C17.5 27.2 15.6 24.4 15.6 20.6C15.6 16.5 17.1 12 20 7.5Z"
          stroke="url(#skinBalanceGold)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Left inner petal */}
        <path
          d="M17.2 27.6C13.8 26.2 11.4 23 10.6 18.8C10.2 16.6 10.6 14.3 11.5 12.6C14 14.5 16 17.8 16.8 21.8"
          stroke="url(#skinBalanceGold)"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right inner petal */}
        <path
          d="M22.8 27.6C26.2 26.2 28.6 23 29.4 18.8C29.8 16.6 29.4 14.3 28.5 12.6C26 14.5 24 17.8 23.2 21.8"
          stroke="url(#skinBalanceGold)"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Outer base petals */}
        <path
          d="M9 24.4C11.4 27.5 15.4 29.2 20 29.2C24.6 29.2 28.6 27.5 31 24.4"
          stroke="url(#skinBalanceGold)"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <line x1="14" y1="32.2" x2="26" y2="32.2" stroke="url(#skinBalanceGold)" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[11px] sm:text-base lg:text-[1.0625rem] font-semibold tracking-[0.08em] sm:tracking-[0.14em] text-[#F6F1E7] whitespace-nowrap shrink-0">
        SKIN BALANCE <span className="text-[#C9A45C] mx-0.5 sm:mx-1">—</span> YOUNG FOREVER
      </span>
    </span>
  );
}
