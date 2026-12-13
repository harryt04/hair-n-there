"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

function stripQueryAndFragment<T extends { url: string }>(event: T): T {
  return { ...event, url: event.url.split(/[?#]/, 1)[0] };
}

export function Telemetry() {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV !== "production") return null;

  return (
    <>
      <Analytics beforeSend={stripQueryAndFragment} />
      <SpeedInsights beforeSend={stripQueryAndFragment} />
    </>
  );
}
