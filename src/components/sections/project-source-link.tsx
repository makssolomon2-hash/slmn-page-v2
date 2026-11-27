"use client";

import posthog from "posthog-js";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectSourceLinkProps = {
  category: string;
  repository: string;
};

export default function ProjectSourceLink({
  category,
  repository,
}: ProjectSourceLinkProps) {
  function captureProjectSourceOpened() {
    if (
      process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
      process.env.NEXT_PUBLIC_POSTHOG_HOST
    ) {
      posthog.capture("project_source_opened", {
        project_category: category,
      });
    }
  }

  return (
    <a
      className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-8 gap-5")}
      href={`https://github.com/makssolomon2-hash/${repository}`}
      onClick={captureProjectSourceOpened}
      rel="noreferrer"
      target="_blank"
    >
      View source on GitHub <span aria-hidden="true" className="text-base text-cyan-300">↗</span>
    </a>
  );
}
