import { BrillanceBadge } from "@/components/brillance/badge";
import type { HeaderSection } from "@/types";

interface SectionHeaderProps {
  header?: HeaderSection | null;
  /** Badge icon used when the CMS leaves the variant unset. */
  defaultBadgeVariant?: string;
}

/** Badge, heading and subtitle of a section, as written in the CMS for the current locale. */
export function SectionHeader({ header, defaultBadgeVariant }: Readonly<SectionHeaderProps>) {
  const badgeVariant = header?.badge?.variant ?? defaultBadgeVariant ?? "dot";
  const badgeText = header?.badge?.text;
  const heading = header?.heading;
  const subtitle = header?.sub_heading;

  if (!badgeText && !heading && !subtitle) return null;

  return (
    <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
      {badgeText ? (
        <BrillanceBadge iconVariant={badgeVariant} text={badgeText} />
      ) : null}

      {heading ? (
        <div className="self-stretch text-center flex justify-center flex-col text-brand-dark text-3xl md:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
          {heading}
        </div>
      ) : null}

      {subtitle ? (
        <div className="self-stretch text-center text-brand-text text-base font-normal leading-7 font-sans whitespace-pre-line">
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
