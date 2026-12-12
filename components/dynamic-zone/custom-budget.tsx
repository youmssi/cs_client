"use client";

import type { CustomBudgetBlock } from "@/types";
import { ANCHORS } from "@/lib/constants";
import { triggerSurvey, FORMBRICKS_ACTIONS } from "@/lib/formbricks";
import { useBooking } from "@/features/booking";
import { getUiMessages } from "@/lib/messages";

function parseTrustSignals(value: unknown): string[] {
  if (typeof value === "string") return value.split("\n").map((s) => s.trim()).filter(Boolean);
  if (Array.isArray(value)) return (value as { text?: string }[]).map((v) => v?.text ?? String(v)).filter(Boolean);
  return [];
}

export function CustomBudget({
  heading,
  sub_heading,
  trust_signals,
  cta_text,
  locale,
}: Readonly<CustomBudgetBlock & { locale?: string }>) {
  const messages = getUiMessages(locale).customBudget;
  const signals = parseTrustSignals(trust_signals);
  const { openBooking } = useBooking();

  // The project form is a Formbricks survey; when it cannot open, the visitor
  // gets the booking dialog (calendar, WhatsApp, phone, email) instead.
  const handleSubmitProject = async () => {
    const opened = await triggerSurvey(FORMBRICKS_ACTIONS.CUSTOM_PROJECT);
    if (!opened) openBooking();
  };

  return (
    <section
      id={ANCHORS.CUSTOM_PROJECT}
      className="w-full border-b border-brand-ink/12 flex justify-center items-center"
    >
      <div className="flex-1 px-4 md:px-12 py-16 md:py-20 flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-16">
        {/* Left: text */}
        <div className="w-full lg:max-w-[420px] flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-ink/16 w-fit">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-ink opacity-60" />
            <span className="text-brand-text text-xs font-medium leading-4">{messages.badge}</span>
          </div>

          <h2 className="text-brand-dark text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
            {heading}
          </h2>

          <p className="text-brand-text text-base leading-7">
            {sub_heading}
          </p>

          <ul className="flex flex-col gap-2 mt-2">
            {signals.map((signal, i) => (
              <li key={i} className="flex items-center gap-2.5 text-brand-ink">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.5 4.5L6.5 11.5L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-brand-dark text-sm font-medium">{signal}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: card */}
        <div className="w-full lg:flex-1 p-6 md:p-8 bg-white border border-brand-border flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-brand-ink/60 text-xs font-medium uppercase tracking-widest">{messages.stepsTitle}</p>
            <div className="flex flex-col gap-3 mt-3">
              {messages.steps.map((text, i) => ({ step: String(i + 1).padStart(2, "0"), text })).map(({ step, text }) => (
                <div key={step} className="flex items-start gap-4">
                  <span className="text-brand-ink/30 text-sm font-medium font-serif w-6 shrink-0 pt-0.5">{step}</span>
                  <p className="text-brand-dark text-sm leading-6">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmitProject}
            className="self-stretch px-4 py-3 bg-brand-ink text-brand-surface-raised text-sm font-medium text-center rounded-sm hover:bg-brand-dark transition-colors duration-200 cursor-pointer"
          >
            {cta_text || messages.submit}
          </button>

          <p className="text-brand-ink/45 text-xs text-center leading-5">
            {messages.margin}
            <br />
            {messages.honesty}
          </p>
        </div>
      </div>
    </section>
  );
}
