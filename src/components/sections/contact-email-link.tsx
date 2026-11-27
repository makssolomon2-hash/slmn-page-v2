"use client";

import posthog from "posthog-js";
import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export default function ContactEmailLink() {
  function captureContactEmailStarted() {
    if (
      process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
      process.env.NEXT_PUBLIC_POSTHOG_HOST
    ) {
      posthog.capture("contact_email_started", {
        contact_surface: "contact_section",
      });
    }
  }

  return (
    <a
      className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-3 font-semibold")}
      data-motion-reveal
      href="mailto:maks.solomon2@gmail.com"
      onClick={captureContactEmailStarted}
    >
      Let&apos;s talk
      <ArrowIcon diagonal />
    </a>
  );
}
