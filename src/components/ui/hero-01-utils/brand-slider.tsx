import { useState } from 'react';

export interface BrandList {
  image: string;
  lightimg: string;
  name: string;
}

interface BrandSliderProps {
  brandList: BrandList[];
}

export default function BrandSlider({ brandList }: BrandSliderProps) {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const doubledList = [...brandList, ...brandList];

  return (
    <div
      aria-label="Sample brand marks showcase"
      className="border-y border-white/12 bg-[#070B2A]/82 md:bg-[#070B2A]/60 py-7 overflow-hidden md:backdrop-blur-xs"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#9A9B9F]">
          Built For Ambitious Brands
        </p>
        <p className="text-[11px] text-[#9A9B9F]/70">
          Sample identity marks — placeholder strip (not client endorsements)
        </p>
      </div>

      <div className="relative flex w-full overflow-hidden">
        <div className="advybe-marquee flex shrink-0 items-center gap-14 sm:gap-20 pr-14 sm:pr-20">
          {doubledList.map((brand, idx) => {
            const key = `${brand.name}-${idx}`;
            return (
              <div
                key={key}
                className="flex h-10 min-w-[120px] items-center justify-center opacity-60 transition-opacity hover:opacity-100"
              >
                {failedLogos[brand.name] ? (
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F4F0]">
                    {brand.name}
                  </span>
                ) : (
                  <img
                    src={brand.lightimg || brand.image}
                    alt={`${brand.name} placeholder mark`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedLogos((prev) => ({ ...prev, [brand.name]: true }))
                    }
                    className="h-7 w-auto max-w-[130px] object-contain"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
