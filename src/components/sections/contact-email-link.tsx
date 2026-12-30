"use client";

import { withPostHog } from "@/lib/posthog";
import { buttonVariants } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export default function ContactEmailLink() {
  function captureContactEmailStarted() {
    withPostHog((posthog) => {
      posthog.capture("contact_email_started", {
        contact_surface: "contact_section",
      });
    });
  }

  return (
    <a
      className={cn(buttonVariants({ variant: "default", size: "lg" }), "gap-3 font-semibold")}
      href="mailto:maks.solomon2@gmail.com"
      onClick={captureContactEmailStarted}
    >
      Let&apos;s talk
      <ArrowIcon diagonal />
    </a>
  );
}
