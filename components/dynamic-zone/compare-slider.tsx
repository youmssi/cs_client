"use client";

import { useState } from "react";
import { Compare } from "@/components/aceternity/compare";
import { SectionHeader } from "@/components/global/section-header";
import { getStrapiMediaUrl } from "@/lib/media.strapi";
import { DEFAULT_PRODUCT_ACCENT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { CompareSliderBlock } from "@/types";

interface CompareSliderProps extends CompareSliderBlock {
  accentColor?: string | null;
}

export function CompareSlider({ header_section, pairs, accentColor }: Readonly<CompareSliderProps>) {
  const [activeIdx, setActiveIdx] = useState(0);
  const accent = accentColor ?? DEFAULT_PRODUCT_ACCENT;

  if (!pairs || pairs.length === 0) return null;

  const safeIdx = Math.min(activeIdx, pairs.length - 1);
  const activePair = pairs[safeIdx];
  const beforeUrl = activePair.before_image
    ? getStrapiMediaUrl(activePair.before_image)
    : undefined;
  const afterUrl = activePair.after_image
    ? getStrapiMediaUrl(activePair.after_image)
    : undefined;

  const hasMultiple = pairs.length > 1;

  return (
    <section
      className="w-full border-b border-brand-ink/10 bg-brand-surface-raised"
      style={{ "--product-accent": accent } as React.CSSProperties}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col items-center mb-10 md:mb-14">
          <SectionHeader
            header={header_section}
            defaultHeading="Replace what slows you down"
            defaultSubHeading="Drag the slider to see what changes when you move from legacy workflows to a production system."
          />
        </div>

        {/* Tabs — only when more than one comparison pair is defined */}
        {hasMultiple && (
          <div
            role="tablist"
            aria-label="Comparison scenarios"
            className="flex flex-wrap justify-center items-center gap-2 mb-6 md:mb-8"
          >
            {pairs.map((pair, idx) => {
              const isActive = idx === safeIdx;
              const label = pair.title ?? `Scenario ${idx + 1}`;
              return (
                <button
                  key={pair.id ?? idx}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface-raised",
                    isActive
                      ? "text-brand-ink"
                      : "text-brand-dark/55 hover:text-brand-ink/80 bg-transparent border border-brand-border",
                  )}
                  style={
                    isActive
                      ? ({
                          backgroundColor: `color-mix(in oklch, ${accent} 16%, transparent)`,
                          border: `1px solid color-mix(in oklch, ${accent} 45%, transparent)`,
                          "--tw-ring-color": accent,
                        } as React.CSSProperties)
                      : ({ "--tw-ring-color": accent } as React.CSSProperties)
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Active pair */}
        <div className="flex flex-col gap-4">
          {!hasMultiple && activePair.title && (
            <h3 className="text-xl md:text-2xl font-semibold text-brand-ink text-center">
              {activePair.title}
            </h3>
          )}
          <Compare
            key={activePair.id ?? safeIdx}
            firstImage={beforeUrl}
            secondImage={afterUrl}
            firstLabel={activePair.before_label ?? "Before"}
            secondLabel={activePair.after_label ?? "After"}
          />
        </div>
      </div>
    </section>
  );
}
