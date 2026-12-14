'use client';

import Image from 'next/image';
import { ArrowUpRight, CalendarDays, ChevronRight } from 'lucide-react';
import type { App } from '@/types';
import type { UiMessages } from '@/lib/messages';
import { getMediaUrl } from '@/lib/media';
import { Button } from '@/components/ui/button';
import { LocaleLink } from '@/components/locale-link';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import SpotlightCard from '@/components/reactbits/spotlight-card';
import { useBooking } from '@/features/booking';

interface AppDetailsProps {
  app: App | null;
  messages: UiMessages['catalog'];
  onClose: () => void;
}

function lines(value?: string | null): string[] {
  return (value ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
}

/** Facts of one solution, with the way to its page, its site and a demo. */
export function AppDetails({ app, messages, onClose }: Readonly<AppDetailsProps>) {
  const { openBooking } = useBooking();
  const labels = messages.map;

  const deployment = app
    ? [
        app.is_saas && messages.deployment.saas,
        app.is_on_premise && messages.deployment.onPremise,
        app.is_hybrid && messages.deployment.hybrid,
      ].filter(Boolean)
    : [];
  const features = lines(app?.features);
  const comingSoon = app?.status === 'coming_soon';

  return (
    <Sheet open={app !== null} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" closeLabel={labels.close} className="w-full sm:max-w-md overflow-y-auto bg-brand-surface-raised p-0">
        {app ? (
          <div className="flex flex-col gap-6 p-6">
            <SheetHeader className="p-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 shrink-0 rounded-lg bg-white border border-brand-border flex items-center justify-center overflow-hidden">
                  {app.logo ? (
                    <Image src={getMediaUrl(app.logo.url)} alt="" width={56} height={56} className="w-11 h-11 object-contain" />
                  ) : (
                    <span className="text-brand-ink text-lg font-semibold">{app.name.charAt(0)}</span>
                  )}
                </div>
                <div className="flex flex-col gap-1 text-left">
                  <SheetTitle className="text-brand-dark text-xl font-semibold">{app.name}</SheetTitle>
                  <span className="text-brand-text text-xs font-medium uppercase tracking-widest">
                    {messages.categories[app.category] ?? app.category}
                    {app.status ? ` · ${labels.status[app.status]}` : ''}
                  </span>
                </div>
              </div>
              <SheetDescription className="text-brand-ink text-base leading-7 text-left">{app.tagline}</SheetDescription>
            </SheetHeader>

            {app.description ? <p className="text-brand-text text-sm leading-6">{app.description}</p> : null}

            <SpotlightCard theme="light" className="rounded-xl p-5 flex flex-col gap-3 text-sm">
              {app.price_from ? (
                <div className="flex justify-between gap-4">
                  <span className="text-brand-text">{labels.priceFrom}</span>
                  <span className="text-brand-dark font-medium text-right">{app.price_from}</span>
                </div>
              ) : null}
              {deployment.length > 0 ? (
                <div className="flex justify-between gap-4">
                  <span className="text-brand-text">{labels.deployment}</span>
                  <span className="text-brand-dark font-medium text-right">{deployment.join(' · ')}</span>
                </div>
              ) : null}
              {app.licence ? (
                <div className="flex justify-between gap-4">
                  <span className="text-brand-text">{labels.licence}</span>
                  <span className="text-brand-dark font-medium text-right">{app.licence}</span>
                </div>
              ) : null}
            </SpotlightCard>

            {features.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h3 className="text-brand-dark text-sm font-semibold">{labels.features}</h3>
                <ul className="flex flex-col gap-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-brand-text text-sm leading-6">
                      <ChevronRight className="w-4 h-4 mt-1 shrink-0 text-brand-ink" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-col gap-2 pt-2">
              {app.site_url && !comingSoon ? (
                <Button asChild size="lg">
                  <a href={app.site_url} target="_blank" rel="noopener noreferrer">
                    {labels.visitSite}
                    <ArrowUpRight className="w-4 h-4" aria-hidden />
                    <span className="sr-only">({labels.newTab})</span>
                  </a>
                </Button>
              ) : null}
              {app.external_url && !comingSoon ? (
                <Button asChild size="lg" variant={app.site_url ? 'outline' : 'default'}>
                  <LocaleLink href={app.external_url}>{labels.viewPage}</LocaleLink>
                </Button>
              ) : null}
              <Button size="lg" variant="outline" onClick={() => openBooking()}>
                <CalendarDays className="w-4 h-4" aria-hidden />
                {labels.bookDemo}
              </Button>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
