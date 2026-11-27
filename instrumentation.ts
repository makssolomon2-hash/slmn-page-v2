import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const ingestionHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
const exporter =
  projectToken && ingestionHost
    ? new OTLPLogExporter({
        url: `${ingestionHost.replace(/\/$/, "")}/i/v1/logs`,
        headers: {
          Authorization: `Bearer ${projectToken}`,
          "Content-Type": "application/json",
        },
      })
    : undefined;

export const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({
    "service.name": "slmn-web-page",
  }),
  processors: exporter ? [new BatchLogRecordProcessor({ exporter })] : [],
});

// Only purpose-written records emitted through this logger are exported to PostHog.
export const posthogLog = loggerProvider.getLogger("slmn-web-page-posthog");

export function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  if (!projectToken && process.env.NODE_ENV !== "production") {
    console.warn(
      "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
    );
  }

  if (!ingestionHost && process.env.NODE_ENV !== "production") {
    console.warn(
      "NEXT_PUBLIC_POSTHOG_HOST variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_HOST is configured",
    );
  }
}
