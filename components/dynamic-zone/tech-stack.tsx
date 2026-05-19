"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";
import { SectionHeader } from "@/components/global/section-header";
import { DEFAULT_PRODUCT_ACCENT } from "@/lib/constants";
import { parseBullets } from "@/lib/utils";
import type { TechStackBlock } from "@/types";

interface TechStackProps extends TechStackBlock {
  accentColor?: string | null;
}

export function TechStack({ header_section, groups, accentColor }: Readonly<TechStackProps>) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const accent = accentColor ?? DEFAULT_PRODUCT_ACCENT;

  if (!groups || groups.length === 0) return null;

  return (
    <section
      ref={ref}
      className="w-full border-b border-brand-ink/10 bg-brand-surface"
      style={{ "--product-accent": accent } as React.CSSProperties}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="flex flex-col items-center mb-10 md:mb-14">
          <SectionHeader
            header={header_section}
            defaultHeading="Built on a stack you can trust"
            defaultSubHeading="Modern, production-grade technology — built and maintained from Africa."
          />
        </div>

        <div className="flex flex-col gap-8 md:gap-10">
          {groups.map((group, gIdx) => {
            const items = parseBullets(group.items);
            if (items.length === 0) return null;

            return (
              <motion.div
                key={group.id ?? gIdx}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.5, delay: gIdx * 0.1, ease: "easeOut" }}
                className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8"
              >
                <div className="md:w-44 shrink-0 md:pt-1">
                  <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-brand-text">
                    {group.label}
                  </p>
                </div>
                <ul className="flex-1 flex flex-wrap gap-2 md:gap-2.5">
                  {items.map((item, iIdx) => (
                    <motion.li
                      key={`${group.id ?? gIdx}-${iIdx}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.35,
                        delay: gIdx * 0.1 + iIdx * 0.025,
                        ease: "easeOut",
                      }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border bg-brand-surface-raised text-sm font-medium text-brand-ink transition-colors duration-200 hover:bg-brand-surface-hover"
                      style={{
                        borderColor: `color-mix(in oklch, ${accent} 22%, var(--brand-border))`,
                      }}
                    >
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: accent }}
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
