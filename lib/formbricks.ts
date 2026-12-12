"use client";

import formbricks from "@formbricks/js";
import { envClient } from "@/lib/env.client";

declare global {
  interface Window {
    __formbricksReady?: boolean;
  }
}

/**
 * Named actions — must match exactly what's configured in Formbricks dashboard
 * Settings → Website & App Connection → Actions (Code type)
 *
 * custom-project → triggers "Custom Project" survey (Custom Budget section button)
 */
export const FORMBRICKS_ACTIONS = {
  CUSTOM_PROJECT: "custom-project",
} as const;

/** How long a click waits for the SDK to finish loading before giving up. */
const READY_TIMEOUT_MS = 3000;
const READY_POLL_MS = 200;

function waitUntilReady(): Promise<boolean> {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const check = () => {
      if (window.__formbricksReady) return resolve(true);
      if (Date.now() - startedAt >= READY_TIMEOUT_MS) return resolve(false);
      window.setTimeout(check, READY_POLL_MS);
    };
    check();
  });
}

/**
 * Trigger a Formbricks survey by action name.
 * Resolves to false when Formbricks is not configured, did not load in time
 * (ad blocker, network) or rejected the action, so callers can offer another
 * way to reach us instead of a button that does nothing.
 */
export async function triggerSurvey(action: string): Promise<boolean> {
  if (!envClient.NEXT_PUBLIC_FORMBRICKS_ENV_ID || typeof window === "undefined") return false;
  if (!(await waitUntilReady())) return false;
  try {
    await formbricks.track(action);
    return true;
  } catch {
    return false;
  }
}
