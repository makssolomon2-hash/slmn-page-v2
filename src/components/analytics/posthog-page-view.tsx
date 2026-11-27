"use client";

import { useEffect, useRef } from "react";
import posthog from "posthog-js";

const isPostHogConfigured = Boolean(
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
    process.env.NEXT_PUBLIC_POSTHOG_HOST,
);

export default function PostHogPageView() {
  const hasCapturedPageView = useRef(false);

  useEffect(() => {
    if (!isPostHogConfigured || hasCapturedPageView.current) return;

    hasCapturedPageView.current = true;
    posthog.captureLog({
      body: "portfolio_page_rendered",
      // PostHog's info level maps to OTLP SeverityNumber.INFO (9).
      level: "info",
      attributes: { "portfolio.page": "home" },
    });
  }, []);

  return null;
}
