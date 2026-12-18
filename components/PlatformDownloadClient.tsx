"use client";

import { Suspense, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useAttribution } from "@/hooks/useAttribution";
import { trackDownload, trackEvent } from "@/lib/tracking";
import {
  InstallHelpModal,
  type MacInstallModalCopy,
  type WinInstallModalCopy,
} from "@/components/InstallHelpModal";

export type PlatformClientSlug = "macos" | "windows" | "linux" | "docker";

export type ResolvedPlatformDownloadOption = {
  label: string;
  subtitle: string;
  href: string;
  format: string;
  primary?: boolean;
  badge?: string;
};

type DownloadLinksProps = {
  options: ResolvedPlatformDownloadOption[];
  onOptionClick?: (option: ResolvedPlatformDownloadOption) => void;
};

function PlatformDownloadLinks({ options, onOptionClick }: DownloadLinksProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {options.map((opt) => {
        const isExternal = opt.href.startsWith("http");
        return (
          <a
            key={opt.label}
            href={opt.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            onClick={onOptionClick ? () => onOptionClick(opt) : undefined}
            className={`flex items-center justify-between gap-4 rounded-xl p-4 transition-all ${
              opt.primary
                ? "bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground shadow-lg hover:from-primary-600 hover:to-primary-700"
                : "bg-surface border border-border text-foreground hover:border-primary-500/60"
            }`}
          >
            <div className="min-w-0">
              <div className="font-semibold text-base flex items-center gap-2 flex-wrap">
                <span>{opt.label}</span>
                {opt.badge && (
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap ${
                      opt.primary
                        ? "bg-black/25 text-white border border-white/25"
                        : "bg-primary-500/15 text-primary-300 border border-primary-500/30"
                    }`}
                  >
                    {opt.badge}
                  </span>
                )}
              </div>
              <div
                className={`text-xs mt-0.5 ${
                  opt.primary ? "text-primary-foreground/85" : "text-gray-400"
                }`}
              >
                {opt.subtitle}
              </div>
            </div>
            <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function TrackedPlatformDownloadLinks({
  slug,
  options,
  macModalCopy,
  winModalCopy,
}: {
  slug: PlatformClientSlug;
  options: ResolvedPlatformDownloadOption[];
  macModalCopy?: MacInstallModalCopy;
  winModalCopy?: WinInstallModalCopy;
}) {
  const { copyAttributionToClipboard } = useAttribution();
  const [installModal, setInstallModal] = useState<"mac" | "windows" | null>(null);
  const trackingPlatform = slug === "macos" ? "mac" : slug;

  const handleClick = (opt: ResolvedPlatformDownloadOption) => {
    void copyAttributionToClipboard();
    trackDownload({
      platform: trackingPlatform,
      downloadLink: opt.href,
      location: "platform_page",
      format: opt.format,
    });

    if (
      slug === "macos" &&
      macModalCopy &&
      !opt.href.includes("homebrew")
    ) {
      setInstallModal("mac");
    } else if (
      slug === "windows" &&
      winModalCopy &&
      !opt.href.includes("apps.microsoft.com")
    ) {
      setInstallModal("windows");
    }
  };

  return (
    <>
      <PlatformDownloadLinks options={options} onOptionClick={handleClick} />
      {installModal === "mac" && macModalCopy && (
        <InstallHelpModal
          mode="mac"
          copy={macModalCopy}
          onClose={() => setInstallModal(null)}
        />
      )}
      {installModal === "windows" && winModalCopy && (
        <InstallHelpModal
          mode="windows"
          copy={winModalCopy}
          onClose={() => setInstallModal(null)}
        />
      )}
    </>
  );
}

export function PlatformDownloadGrid({
  slug,
  options,
  macModalCopy,
  winModalCopy,
}: {
  slug: PlatformClientSlug;
  options: ResolvedPlatformDownloadOption[];
  macModalCopy?: MacInstallModalCopy;
  winModalCopy?: WinInstallModalCopy;
}) {
  return (
    <Suspense fallback={<PlatformDownloadLinks options={options} />}>
      <TrackedPlatformDownloadLinks
        slug={slug}
        options={options}
        macModalCopy={macModalCopy}
        winModalCopy={winModalCopy}
      />
    </Suspense>
  );
}

export function PlatformCommandList({
  slug,
  commands,
  copyLabel,
  copiedLabel,
}: {
  slug: PlatformClientSlug;
  commands: Array<{ label: string; code: string }>;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (code: string, index: number) => {
    trackEvent("cli_command_copied", { platform: slug });
    try {
      await navigator.clipboard?.writeText(code);
      setCopiedIndex(index);
      window.setTimeout(() => {
        setCopiedIndex((current) => (current === index ? null : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="space-y-4">
      {commands.map((cmd, idx) => {
        const isCopied = copiedIndex === idx;
        return (
          <div key={cmd.label}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                {cmd.label}
              </p>
              <button
                type="button"
                onClick={() => void handleCopy(cmd.code, idx)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border/70 bg-surface-elevated text-xs font-medium text-gray-300 hover:text-foreground hover:border-primary-500/60 transition-colors cursor-pointer"
                aria-label={`${copyLabel}: ${cmd.label}`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-400">{copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copyLabel}</span>
                  </>
                )}
              </button>
            </div>
            <pre className="rounded-xl bg-black/50 border border-border/70 p-4 overflow-x-auto text-xs sm:text-sm font-mono text-primary-300">
              <code>{cmd.code}</code>
            </pre>
          </div>
        );
      })}
    </div>
  );
}
