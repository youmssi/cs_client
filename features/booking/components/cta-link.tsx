"use client";

import type { ComponentProps, MouseEvent } from "react";
import { LocaleLink } from "@/components/locale-link";
import { resolveBookingUrl } from "@/features/booking/booking";
import { useBooking } from "./booking-provider";

type CtaLinkProps = ComponentProps<typeof LocaleLink> & { href: string };

/**
 * Link for CMS call-to-action buttons. Booking links (the contact anchor or a
 * booking page) open the booking dialog in place; the real booking address
 * stays in `href`, so the link still works without JavaScript or in a new tab.
 */
export function CtaLink({ href, onClick, target, rel, ...props }: Readonly<CtaLinkProps>) {
  const { config, openBooking } = useBooking();
  const bookingUrl = resolveBookingUrl(href, config);

  if (!bookingUrl) {
    return <LocaleLink href={href} onClick={onClick} target={target} rel={rel} {...props} />;
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    // Let modified clicks (new tab, new window) behave like a normal link.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    openBooking(bookingUrl);
  };

  return (
    <LocaleLink
      href={bookingUrl}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      {...props}
    />
  );
}
