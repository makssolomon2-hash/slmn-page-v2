"use client";

import { useEffect, useRef } from "react";
import { withPostHog } from "@/lib/posthog";

export default function PostHogPageView() {
  const hasCapturedPageView = useRef(false);

  useEffect(() => {
    if (hasCapturedPageView.current) return;

    hasCapturedPageView.current = true;
    withPostHog((posthog) => {
      posthog.captureLog({
        body: "portfolio_page_rendered",
        // PostHog's info level maps to OTLP SeverityNumber.INFO (9).
        level: "info",
        attributes: { "portfolio.page": "home" },
      });
    });
  }, []);

  return null;
}
