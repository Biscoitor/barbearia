import type { FC } from 'react';
import { SITE_CONFIG } from '@/config/site';

interface BrandLogoProps {
  size?: 'header' | 'footer';
}

export const BrandLogo: FC<BrandLogoProps> = ({ size = 'header' }) => {
  const isFooter = size === 'footer';

  return (
    <span className="inline-flex flex-col items-stretch select-none leading-none">
      <span
        className={`font-heading font-bold uppercase text-[#EEEEEE] tracking-[0.04em] leading-[0.9] ${
          isFooter ? 'text-[40px] md:text-[48px]' : 'text-[28px] md:text-[34px]'
        }`}
      >
        {SITE_CONFIG.shortName}
      </span>
      <span
        aria-hidden="true"
        className={`w-full bg-[#841F22] ${
          isFooter ? 'h-[3px] my-[7px]' : 'h-[2px] my-[5px]'
        }`}
      />
      <span
        className={`font-body font-normal uppercase text-[#B5B5B5] text-center leading-none ${
          isFooter
            ? 'text-[11px] md:text-[12px] tracking-[0.34em]'
            : 'text-[9px] md:text-[10px] tracking-[0.31em]'
        }`}
      >
        {SITE_CONFIG.subtitle}
      </span>
    </span>
  );
};
