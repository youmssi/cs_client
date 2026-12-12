"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { ExternalLink, Mail, MessageCircle, Phone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import type { Locale } from "@/lib/constants";
import {
  embedTarget,
  formatPhone,
  telHref,
  whatsappHref,
  type BookingConfig,
} from "@/features/booking/booking";
import { BOOKING_MESSAGES } from "@/features/booking/messages";

/** After this delay without the calendar loading, the new-tab link is highlighted. */
const SLOW_LOAD_MS = 8000;
/** Embed namespace, so the dialog's calendar events do not mix with other embeds. */
const CAL_NAMESPACE = "booking-dialog";

interface BookingDialogProps {
  bookingUrl: string | null;
  config: BookingConfig;
  locale: Locale;
  onClose: () => void;
}

const channelClass =
  "inline-flex items-center gap-2 rounded-full border border-brand-ink/15 bg-white px-4 py-2 text-[13px] font-medium text-brand-ink transition-colors hover:bg-brand-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink/40";

export function BookingDialog({ bookingUrl, config, locale, onClose }: Readonly<BookingDialogProps>) {
  const t = BOOKING_MESSAGES[locale];

  return (
    <Dialog open={bookingUrl !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] w-full flex-col gap-5 overflow-y-auto border-brand-ink/12 bg-brand-surface p-5 sm:max-w-3xl lg:max-w-5xl sm:p-6">
        <DialogHeader className="pr-8 text-left">
          <DialogTitle className="font-serif text-3xl font-normal text-brand-ink">{t.title}</DialogTitle>
          <DialogDescription className="text-sm text-brand-text">{t.description}</DialogDescription>
        </DialogHeader>

        {/* Remount per booking page so the loading state starts fresh. */}
        {bookingUrl && <BookingCalendar key={bookingUrl} bookingUrl={bookingUrl} locale={locale} />}

        <div className="flex flex-col gap-3 border-t border-brand-ink/10 pt-4">
          <p className="text-sm font-medium text-brand-dark">{t.otherChannels}</p>
          <div className="flex flex-wrap gap-2">
            {config.whatsapp && (
              <a
                href={whatsappHref(config.whatsapp, t.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={channelClass}
              >
                <MessageCircle className="size-4" aria-hidden />
                {t.whatsapp}
              </a>
            )}
            {config.phones.map((phone) => (
              <a key={phone.number} href={telHref(phone.number)} className={channelClass}>
                <Phone className="size-4" aria-hidden />
                <span>
                  {t.call} {phone.label && <span className="text-brand-text">({phone.label})</span>}{" "}
                  <span className="whitespace-nowrap">{formatPhone(phone.number)}</span>
                </span>
              </a>
            ))}
            <a href={`mailto:${config.email}`} className={channelClass}>
              <Mail className="size-4" aria-hidden />
              {config.email}
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function BookingCalendar({ bookingUrl, locale }: Readonly<{ bookingUrl: string; locale: Locale }>) {
  const t = BOOKING_MESSAGES[locale];
  const { origin, link } = embedTarget(bookingUrl);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getCalApi({ namespace: CAL_NAMESPACE }).then((cal) => {
      if (cancelled) return;
      cal("on", { action: "linkReady", callback: () => setLoaded(true) });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loaded) return;
    const timer = window.setTimeout(() => setSlow(true), SLOW_LOAD_MS);
    return () => window.clearTimeout(timer);
  }, [loaded]);

  return (
    <div className="flex flex-col gap-2">
      <div className="relative h-[min(65dvh,620px)] w-full overflow-y-auto rounded-lg border border-brand-ink/10 bg-white">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-sm text-brand-text">
            <Spinner className="size-6" />
            {t.loading}
          </div>
        )}
        <Cal
          namespace={CAL_NAMESPACE}
          calOrigin={origin}
          calLink={link}
          config={{ layout: "month_view", theme: "light" }}
          className="min-h-full w-full"
          aria-label={t.calendarTitle}
        />
      </div>
      <p className={slow && !loaded ? "text-sm text-brand-ink" : "text-xs text-brand-text"}>
        {slow && !loaded && <span className="mr-1 font-medium">{t.slowHint}</span>}
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-brand-ink"
        >
          {t.openInNewTab}
          <ExternalLink className="size-3" aria-hidden />
        </a>
      </p>
    </div>
  );
}
