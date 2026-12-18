export interface DownloadTrackingParams {
  platform: "mac" | "windows" | "linux" | "docker" | "advanced";
  downloadLink: string;
  location?: string;
  format?: string;
}

type TrackingParams = Record<string, string | number | boolean | Record<string, string>>;

type PendingPageview = {
  url: string;
  referrer?: string;
};

type PostHogClient = {
  __loaded?: boolean;
  capture: (eventName: string, properties?: TrackingParams) => void;
  get_distinct_id?: () => string | undefined;
};

type PostHogRuntimeConfig = {
  key?: string;
  host?: string;
  initialized?: boolean;
  client?: PostHogClient | null;
  loading?: Promise<PostHogClient | null>;
};

declare global {
  interface Window {
    __CINERENAME_POSTHOG__?: PostHogRuntimeConfig;
  }
}

const DEFAULT_POSTHOG_HOST = "/cr-stats";
const POSTHOG_UI_HOST = "https://eu.posthog.com";

let pendingPageviews: PendingPageview[] = [];
let lastTrackedPageviewUrl: string | null = null;

const getRuntimeConfig = (): PostHogRuntimeConfig | null => {
  if (typeof window === "undefined") return null;
  return window.__CINERENAME_POSTHOG__ ?? null;
};

const flushPendingPageviews = (client: PostHogClient): void => {
  if (!client?.__loaded || pendingPageviews.length === 0) return;

  const queue = pendingPageviews;
  pendingPageviews = [];

  for (const item of queue) {
    client.capture("$pageview", {
      $current_url: item.url,
      ...(item.referrer ? { $referrer: item.referrer } : {}),
    });
  }
};

export const configurePostHog = (
  key?: string | null,
  host?: string | null
): void => {
  if (typeof window === "undefined") return;
  const apiKey = key?.trim();
  if (!apiKey) return;

  window.__CINERENAME_POSTHOG__ = {
    ...(window.__CINERENAME_POSTHOG__ ?? {}),
    key: apiKey,
    host: host?.trim() || DEFAULT_POSTHOG_HOST,
  };
};

export const loadPostHog = async (): Promise<PostHogClient | null> => {
  const config = getRuntimeConfig();
  if (!config?.key) return null;
  if (config.client?.__loaded) {
    flushPendingPageviews(config.client);
    return config.client;
  }
  if (config.loading) return config.loading;

  config.loading = import("posthog-js")
    .then((mod) => {
      const client = (mod.default ?? mod) as PostHogClient & {
        init?: (key: string, options: Record<string, unknown>) => void;
      };

      if (!config.initialized && !client.__loaded && client.init) {
        client.init(config.key as string, {
          api_host: config.host || DEFAULT_POSTHOG_HOST,
          ui_host: POSTHOG_UI_HOST,
          person_profiles: "identified_only",
          capture_pageview: false,
          capture_pageleave: true,
          autocapture: false,
          rageclick: false,
          disable_session_recording: true,
          disable_surveys: true,
          disable_surveys_automatic_display: true,
          disable_product_tours: true,
          capture_performance: true,
          advanced_disable_flags: true,
          persistence: "localStorage",
        });
        config.initialized = true;
      }

      config.client = client;
      flushPendingPageviews(client);
      return client;
    })
    .catch(() => {
      config.loading = undefined;
      return null;
    });

  return config.loading;
};

export const trackPageview = (url: string): void => {
  if (typeof window === "undefined" || !url) return;
  if (lastTrackedPageviewUrl === url) return;

  const previousUrl = lastTrackedPageviewUrl;
  lastTrackedPageviewUrl = url;
  const referrer =
    previousUrl ||
    (typeof document !== "undefined" && document.referrer ? document.referrer : undefined);

  pendingPageviews.push({
    url,
    ...(referrer ? { referrer } : {}),
  });

  const client = getRuntimeConfig()?.client;
  if (client?.__loaded) {
    flushPendingPageviews(client);
  }
};

export const getLoadedPostHogDistinctId = (): string | null => {
  const client = getRuntimeConfig()?.client;
  if (client?.__loaded && typeof client.get_distinct_id === "function") {
    return client.get_distinct_id() ?? null;
  }
  return null;
};

const captureWhenReady = (eventName: string, params?: TrackingParams): void => {
  if (typeof window === "undefined") return;

  void loadPostHog().then((client) => {
    if (client?.__loaded) {
      client.capture(eventName, params);
    }
  });
};

export const trackDownload = ({
  platform,
  downloadLink,
  location = "download_page",
  format = "default",
}: DownloadTrackingParams): void => {
  captureWhenReady("download_clicked", {
    platform,
    format,
    download_link: downloadLink,
    location,
    $set: {
      last_download_platform: platform,
      last_download_format: format,
      last_download_date: new Date().toISOString(),
    },
  });
};

export const trackEvent = (
  eventName: string,
  params?: Record<string, string | number | boolean>
): void => {
  captureWhenReady(eventName, params);
};
