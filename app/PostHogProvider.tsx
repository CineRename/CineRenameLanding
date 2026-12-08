"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { configurePostHog, loadPostHog, trackPageview } from "@/lib/tracking";

type PostHogProviderProps = {
  children: React.ReactNode;
  posthogKey?: string | null;
  posthogHost?: string | null;
};

function PostHogPageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? "";

  useEffect(() => {
    if (typeof window === "undefined") return;
    trackPageview(window.location.href);
  }, [pathname, search]);

  return null;
}

export function PostHogProvider({
  children,
  posthogKey,
  posthogHost,
}: PostHogProviderProps) {
  useEffect(() => {
    configurePostHog(posthogKey, posthogHost);
    if (!posthogKey?.trim()) return;

    let started = false;
    let idleId: number | null = null;

    const triggerLoad = () => {
      if (started) return;
      started = true;
      void loadPostHog();
    };

    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(triggerLoad, { timeout: 1500 });
      } else {
        triggerLoad();
      }
    }, 1200);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        triggerLoad();
      }
    };

    const handlePageHide = () => {
      triggerLoad();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      window.clearTimeout(timer);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, [posthogHost, posthogKey]);

  return (
    <>
      <Suspense fallback={null}>
        <PostHogPageviewTracker />
      </Suspense>
      {children}
    </>
  );
}

export default PostHogProvider;
