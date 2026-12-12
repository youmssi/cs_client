"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { envClient } from "@/lib/env.client";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/constants";
import { parsePhones, type BookingConfig } from "@/features/booking/booking";
import { BookingDialog } from "./booking-dialog";

interface BookingContextValue {
  config: BookingConfig;
  /** Opens the booking dialog on the given booking page, or on the default one. */
  openBooking: (bookingUrl?: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

const BOOKING_CONFIG: BookingConfig = {
  defaultUrl: envClient.NEXT_PUBLIC_BOOKING_URL,
  email: envClient.NEXT_PUBLIC_CONTACT_EMAIL,
  phones: parsePhones(envClient.NEXT_PUBLIC_CONTACT_PHONES),
  whatsapp: envClient.NEXT_PUBLIC_CONTACT_WHATSAPP,
};

function toLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? "") ? (value as Locale) : DEFAULT_LOCALE;
}

export function BookingProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const params = useParams<{ locale?: string }>();
  const locale = toLocale(params?.locale);
  const [bookingUrl, setBookingUrl] = useState<string | null>(null);

  const openBooking = useCallback((url?: string) => {
    setBookingUrl(url ?? BOOKING_CONFIG.defaultUrl);
  }, []);

  const value = useMemo(() => ({ config: BOOKING_CONFIG, openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog
        bookingUrl={bookingUrl}
        config={BOOKING_CONFIG}
        locale={locale}
        onClose={() => setBookingUrl(null)}
      />
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used inside <BookingProvider>");
  return context;
}
