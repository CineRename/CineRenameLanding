"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Play, ExternalLink } from "lucide-react";
import { trackEvent } from "@/lib/tracking";

const VIDEO_ID = "x8KdVDrqXZ4";

export default function VideoDemo({ className = "" }: { className?: string }) {
  const t = useTranslations("videoDemo");
  const [playing, setPlaying] = useState(false);

  return (
    <section className={`px-4 sm:px-6 lg:px-8 py-14 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-400 mb-2">
            {t("eyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/80 bg-black shadow-2xl">
          {playing ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title={t("title")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setPlaying(true);
                trackEvent("video_demo_play", { video_id: VIDEO_ID });
              }}
              aria-label={t("playAria")}
              className="group relative w-full h-full block text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt={t("thumbnailAlt")}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-primary-500 text-primary-foreground shadow-2xl ring-4 ring-primary-500/30 group-hover:scale-105 group-hover:bg-primary-400 transition-all">
                  <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-gray-200">
                <span className="px-2.5 py-1 rounded-md bg-black/70 border border-white/15 font-medium">
                  {t("watchBadge")}
                </span>
                <span className="px-2 py-1 rounded-md bg-black/70 border border-white/15 font-mono">
                  4:06
                </span>
              </div>
            </button>
          )}
        </div>

        <div className="mt-3 flex justify-end">
          <a
            href={`https://youtu.be/${VIDEO_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary-300 transition-colors"
          >
            <span>{t("youtubeLink")}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
