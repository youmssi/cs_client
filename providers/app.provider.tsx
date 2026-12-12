"use client";

import { Suspense } from "react";
import { FormbricksProvider } from "./formbricks.provider";
import { BookingProvider } from "@/features/booking";

export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <FormbricksProvider />
      </Suspense>
      <BookingProvider>{children}</BookingProvider>
    </>
  );
}
