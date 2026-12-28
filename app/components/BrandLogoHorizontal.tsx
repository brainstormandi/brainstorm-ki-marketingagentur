import React from 'react';

interface BrandLogoHorizontalProps {
  theme?: 'light' | 'dark';
}

export default function BrandLogoHorizontal({ theme = 'light' }: BrandLogoHorizontalProps) {
  const isDark = theme === 'dark';

  return (
    <span
      className={`inline-flex items-center gap-3 sm:gap-3.5 select-none pointer-events-none transition-opacity duration-200 group-hover:opacity-85 ${
        isDark ? 'text-white' : 'text-[#11100E]'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 245 326"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="h-[46px] sm:h-[52px] lg:h-[58px] w-auto shrink-0"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth={22}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="122" cy="203" r="37.25" />
          <path d="M 47.5 11 L 47.5 203 A 74.5 74.5 0 1 0 122 128.5" />
          <path d="M 10.5 203 A 111.5 111.5 0 1 0 122 91.5" />
        </g>
      </svg>

      <span className="flex flex-col items-start justify-center">
        <span className="font-[var(--font-geist)] text-[19px] sm:text-[22px] lg:text-[25px] leading-none tracking-[-0.03em] whitespace-nowrap">
          <span className="font-normal">brainstorm </span>
          <span className="font-bold">ki agentur</span>
        </span>
        <span className="mt-1.5 inline-flex items-center rounded-[4px] bg-[#F7C429] px-2.5 sm:px-3 py-[4px] font-[var(--font-geist)] text-[11px] sm:text-[12.5px] lg:text-[13.5px] font-medium tracking-[0.01em] leading-none text-[#11100E] whitespace-nowrap">
          kreativ. intelligent. echt.
        </span>
      </span>
    </span>
  );
}
