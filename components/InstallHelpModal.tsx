"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  ShieldAlert,
  Sparkles,
  Store,
  X,
} from "lucide-react";

export type MacInstallModalCopy = {
  title: string;
  badge: string;
  subtitle: string;
  step1Title: string;
  step1Text: string;
  step1Sub1: string;
  step1Sub2: string;
  step1Sub3: string;
  step1Terminal: string;
  step2Title: string;
  step2Text: string;
  step2Sub1: string;
  step2Sub2: string;
  copyCmd: string;
  copiedCmd: string;
  close: string;
};

export type WinInstallModalCopy = {
  title: string;
  badge: string;
  subtitle: string;
  step1Title: string;
  step1Sub1: string;
  step1Sub2: string;
  step2Title: string;
  step2Text: string;
  storeLink: string;
  close: string;
};

const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9N7JL6NXFVGW";
const MAC_UNLOCK_COMMAND = "xattr -cr /Applications/CineRename.app";

type InstallHelpModalProps =
  | {
      mode: "mac";
      copy: MacInstallModalCopy;
      onClose: () => void;
    }
  | {
      mode: "windows";
      copy: WinInstallModalCopy;
      onClose: () => void;
    };

export function InstallHelpModal(props: InstallHelpModalProps) {
  const { mode, copy, onClose } = props;
  const [copiedTerminal, setCopiedTerminal] = useState(false);

  const handleCopyCommand = () => {
    try {
      void navigator.clipboard?.writeText(MAC_UNLOCK_COMMAND);
      setCopiedTerminal(true);
      window.setTimeout(() => setCopiedTerminal(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
    >
      <div className="relative w-full max-w-lg bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-7 text-left max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-surface-elevated cursor-pointer"
          aria-label={copy.close}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-400 border border-primary-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            {copy.badge}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
          {copy.title}
        </h3>

        <p className="text-sm text-gray-300 mb-5 leading-relaxed">
          {copy.subtitle}
        </p>

        {mode === "mac" ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-2.5">
              <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <h4>{copy.step1Title}</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {copy.step1Text}
              </p>
              <ol className="text-xs text-gray-400 space-y-1.5 list-decimal list-inside pl-1 leading-relaxed">
                <li>{copy.step1Sub1}</li>
                <li>{copy.step1Sub2}</li>
                <li>{copy.step1Sub3}</li>
              </ol>

              <div className="pt-2 border-t border-border/50">
                <p className="text-[11px] text-gray-400 mb-1.5 font-medium">
                  {copy.step1Terminal}
                </p>
                <div className="flex items-center justify-between gap-2 bg-black/40 border border-border/60 rounded-lg px-3 py-2 font-mono text-[11px] text-primary-300">
                  <span className="select-all break-all">
                    {MAC_UNLOCK_COMMAND}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    className="text-xs font-sans text-gray-300 hover:text-white flex items-center gap-1 shrink-0 px-2.5 py-1 rounded bg-surface hover:bg-surface-elevated transition-colors border border-border/60 cursor-pointer"
                  >
                    {copiedTerminal ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">
                          {copy.copiedCmd}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.copyCmd}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-2">
              <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm">
                <KeyRound className="w-4 h-4 shrink-0" />
                <h4>{copy.step2Title}</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {copy.step2Text}
              </p>
              <ul className="text-xs text-gray-400 space-y-1.5 list-disc list-inside pl-1 leading-relaxed">
                <li>{copy.step2Sub1}</li>
                <li>
                  <strong className="text-foreground">{copy.step2Sub2}</strong>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-2.5">
              <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <h4>{copy.step1Title}</h4>
              </div>
              <ol className="text-xs text-gray-300 space-y-1.5 list-decimal list-inside pl-1 leading-relaxed">
                <li>{copy.step1Sub1}</li>
                <li>{copy.step1Sub2}</li>
              </ol>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-3">
              <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm">
                <Store className="w-4 h-4 shrink-0" />
                <h4>{copy.step2Title}</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {copy.step2Text}
              </p>
              <a
                href={MICROSOFT_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface hover:bg-background border border-border/80 hover:border-primary-500/60 text-xs font-medium text-foreground transition-colors"
              >
                <Store className="w-3.5 h-3.5 text-primary-400" />
                <span>{copy.storeLink}</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </a>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-primary-foreground shadow-md transition-all text-sm cursor-pointer"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
}
