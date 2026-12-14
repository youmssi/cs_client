'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import { useQueryState } from 'nuqs';
import { Building2 } from 'lucide-react';
import type { App } from '@/types';
import type { UiMessages } from '@/lib/messages';
import { DEFAULT_METADATA } from '@/lib/constants';
import { getMediaUrl } from '@/lib/media';
import BorderGlow from '@/components/reactbits/border-glow';
import DotGrid from '@/components/reactbits/dot-grid';
import { AppDetails } from './app-details';

interface AppMapProps {
  apps: App[];
  messages: UiMessages['catalog'];
}

/** Query parameter holding the solution whose details are open; shareable. */
const DETAILS_PARAM = 'product';

interface Point {
  x: number;
  y: number;
}

interface Lines {
  width: number;
  height: number;
  input: string;
  outputs: string[];
}

/** A horizontal S-curve between two points, as in a wiring diagram. */
function curve(from: Point, to: Point): string {
  const middle = (from.x + to.x) / 2;
  return `M ${from.x} ${from.y} C ${middle} ${from.y}, ${middle} ${to.y}, ${to.x} ${to.y}`;
}

function edge(element: Element, container: DOMRect, side: 'left' | 'right'): Point {
  const box = element.getBoundingClientRect();
  return { x: (side === 'left' ? box.left : box.right) - container.left, y: box.top + box.height / 2 - container.top };
}

/** Lines from the input to MRVIN100 and from MRVIN100 to every solution, measured from the layout. */
function useLines(container: React.RefObject<HTMLDivElement | null>, count: number) {
  const [lines, setLines] = useState<Lines | null>(null);

  // The observer also reports the first size, so the lines are drawn on mount.
  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;

    const measure = () => {
      const input = root.querySelector('[data-map="input"]');
      const core = root.querySelector('[data-map="core"]');
      const outputs = [...root.querySelectorAll('[data-map="output"]')];
      if (!input || !core || outputs.length === 0 || getComputedStyle(root).display === 'none') return;

      const box = root.getBoundingClientRect();
      const coreLeft = edge(core, box, 'left');
      const coreRight = edge(core, box, 'right');
      setLines({
        width: box.width,
        height: box.height,
        input: curve(edge(input, box, 'right'), coreLeft),
        outputs: outputs.map((output) => curve(coreRight, edge(output, box, 'left'))),
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [container, count]);

  return lines;
}

function Logo({ app, size }: Readonly<{ app: App; size: number }>) {
  if (!app.logo) {
    return <span className="text-brand-ink text-sm font-semibold">{app.name.charAt(0)}</span>;
  }
  return (
    <Image
      src={getMediaUrl(app.logo.url)}
      alt=""
      width={size}
      height={size}
      className="object-contain"
      style={{ width: size, height: size }}
    />
  );
}

function OutputNode({
  app,
  messages,
  onOpen,
}: Readonly<{ app: App; messages: UiMessages['catalog']; onOpen: (slug: string) => void }>) {
  const comingSoon = app.status === 'coming_soon';
  return (
    <button
      type="button"
      data-map="output"
      onClick={() => onOpen(app.slug)}
      aria-label={`${messages.map.openDetails} ${app.name}`}
      className="group flex w-full max-w-[300px] items-center gap-3 rounded-lg border border-brand-border bg-white/90 px-3 py-2.5 text-left shadow-[0_1px_2px_rgba(55,50,47,0.06)] backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-ink/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ink/40"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-brand-surface">
        <Logo app={app} size={26} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
          {app.name}
          {comingSoon ? (
            <span className="rounded-full border border-brand-border px-1.5 py-px text-[10px] font-medium text-brand-text">
              {messages.map.status.coming_soon}
            </span>
          ) : null}
        </span>
        <span className="truncate text-xs text-brand-text">{messages.categories[app.category] ?? app.category}</span>
      </span>
    </button>
  );
}

function InputNode({ messages }: Readonly<{ messages: UiMessages['catalog'] }>) {
  return (
    <div
      data-map="input"
      className="flex items-center gap-3 rounded-lg border border-brand-border bg-white/90 px-4 py-3 shadow-[0_1px_2px_rgba(55,50,47,0.06)] backdrop-blur"
    >
      <Building2 className="h-6 w-6 text-brand-ink" aria-hidden />
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-brand-dark">{messages.map.inputTitle}</span>
        <span className="text-xs text-brand-text">{messages.map.inputText}</span>
      </span>
    </div>
  );
}

function CoreNode({ messages }: Readonly<{ messages: UiMessages['catalog'] }>) {
  return (
    <div data-map="core">
      <BorderGlow
        borderRadius={20}
        backgroundColor="#FBFAF9"
        glowColor="30 30 40"
        colors={['#37322F', '#A8A29E', '#605A57']}
        glowIntensity={0.6}
        fillOpacity={0.15}
        className="w-44"
      >
        <div className="flex flex-col items-center gap-3 px-6 py-7 text-center">
          <span className="text-brand-ink text-2xl font-bold tracking-tight">{DEFAULT_METADATA.SITE_NAME}</span>
          <span className="text-xs font-medium text-brand-text">{messages.map.coreText}</span>
        </div>
      </BorderGlow>
    </div>
  );
}

/**
 * The apps page map: the visitor's organisation flows into MRVIN100, which
 * flows out to every solution. Selecting a solution opens its details.
 */
export function AppMap({ apps, messages }: Readonly<AppMapProps>) {
  const [selected, setSelected] = useQueryState(DETAILS_PARAM);
  const reduceMotion = useReducedMotion();
  const desktop = useRef<HTMLDivElement>(null);
  const lines = useLines(desktop, apps.length);

  const open = (slug: string) => void setSelected(slug);
  const current = apps.find((app) => app.slug === selected) ?? null;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <DotGrid
          dotSize={2}
          gap={22}
          baseColor="#D6D3D1"
          activeColor="#37322F"
          proximity={110}
          mouseInteraction={!reduceMotion}
          intro={!reduceMotion}
          paused={Boolean(reduceMotion)}
        />
      </div>

      <nav aria-label={messages.map.ariaLabel} className="relative">
        {/* Desktop: input → MRVIN100 → solutions, joined by measured curves. */}
        <div
          ref={desktop}
          className="relative hidden lg:grid grid-cols-[1fr_auto_1.2fr] items-center gap-16 px-12 py-14"
        >
          {lines ? (
            <svg
              className="pointer-events-none absolute inset-0"
              width={lines.width}
              height={lines.height}
              aria-hidden
            >
              {[lines.input, ...lines.outputs].map((d, index) => (
                <g key={d}>
                  <path d={d} fill="none" stroke="#D6D3D1" strokeWidth={1.25} />
                  {reduceMotion ? null : (
                    <path
                      d={d}
                      fill="none"
                      stroke="#37322F"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      pathLength={100}
                      strokeDasharray="6 94"
                      className="app-map-pulse"
                      style={{ animationDelay: `${index * 0.35}s` }}
                    />
                  )}
                </g>
              ))}
            </svg>
          ) : null}

          <div className="flex justify-start">
            <InputNode messages={messages} />
          </div>
          <CoreNode messages={messages} />
          <ul className="flex flex-col gap-3">
            {apps.map((app) => (
              <li key={app.slug}>
                <OutputNode app={app} messages={messages} onOpen={open} />
              </li>
            ))}
          </ul>
        </div>

        {/* Phone and tablet: the same flow, top to bottom. */}
        <div className="relative flex flex-col items-center gap-0 px-4 py-10 lg:hidden">
          <InputNode messages={messages} />
          <span className="h-8 w-px bg-brand-border" aria-hidden />
          <CoreNode messages={messages} />
          <span className="h-8 w-px bg-brand-border" aria-hidden />
          <ul className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            {apps.map((app) => (
              <li key={app.slug}>
                <OutputNode app={app} messages={messages} onOpen={open} />
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <AppDetails app={current} messages={messages} onClose={() => void setSelected(null)} />
    </div>
  );
}
