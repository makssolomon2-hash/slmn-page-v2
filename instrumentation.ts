import type { LoggerProvider } from "@opentelemetry/sdk-logs";

export let loggerProvider: LoggerProvider | undefined;
// Only explicitly emitted records go to PostHog. Logging is optional.
export let posthogLog: ReturnType<LoggerProvider["getLogger"]> = {
  enabled: () => false,
  emit: () => {},
};

export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || loggerProvider) return;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  if (!token || !host) return;

  try {
    const [
      { OTLPLogExporter },
      { BatchLogRecordProcessor, LoggerProvider },
      { resourceFromAttributes },
    ] = await Promise.all([
      import("@opentelemetry/exporter-logs-otlp-http"),
      import("@opentelemetry/sdk-logs"),
      import("@opentelemetry/resources"),
    ]);

    const exporter = new OTLPLogExporter({
      url: host.replace(/\/$/, "") + "/i/v1/logs",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
    });
    loggerProvider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": "slmn-web-page" }),
      processors: [new BatchLogRecordProcessor({ exporter })],
    });
    posthogLog = loggerProvider.getLogger("slmn-web-page-posthog");
  } catch {
    console.warn("PostHog server logging could not start.");
  }
}
