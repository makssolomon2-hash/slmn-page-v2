import type { PostHog } from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
let client: Promise<PostHog | undefined> | undefined;

// Share one import and keep early events in order while the SDK initializes.
export function loadPostHog() {
  if (!token || !host || typeof window === "undefined") return;

  client ??= import("posthog-js")
    .then(({ default: posthog }) =>
      posthog.init(token, {
        api_host: host,
        defaults: "2026-08-30",
        capture_exceptions: true,
        debug: process.env.NODE_ENV === "development",
      }),
    )
    .catch(() => {
      if (process.env.NODE_ENV === "development") {
        console.warn("PostHog could not start. Analytics are disabled for this page.");
      }
      return undefined;
    });
  return client;
}

export function withPostHog(action: (posthog: PostHog) => void) {
  void loadPostHog()?.then((posthog) => {
    if (posthog) action(posthog);
  }).catch(() => {
    if (process.env.NODE_ENV === "development") {
      console.warn("PostHog could not record an event.");
    }
  });
}
