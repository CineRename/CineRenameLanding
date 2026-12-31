"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Clock,
  Copy,
  Check,
  Download,
  Upload,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  ChevronDown,
  AlertCircle,
  Subtitles,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/tracking";
import { convertSrt, formatSrtTimestamp } from "@/lib/srt-fps";

export interface SubtitleToolCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  homeLabel: string;
  toolsLabel: string;
  privacyNote: string;
  presetsLabel: string;
  presets: {
    palToNtsc: string;
    ntscToPal: string;
    cinemaToNtsc: string;
    shiftOnly: string;
  };
  sourceFpsLabel: string;
  targetFpsLabel: string;
  offsetLabel: string;
  offsetHint: string;
  uploadButton: string;
  loadSampleButton: string;
  clearLabel: string;
  inputLabel: string;
  inputPlaceholder: string;
  outputLabel: string;
  copyButton: string;
  copied: string;
  downloadButton: string;
  cuesDetected: string;
  previewTitle: string;
  colBefore: string;
  colAfter: string;
  colText: string;
  emptyWarning: string;
  cta: {
    title: string;
    subtitle: string;
    button: string;
    secondary: string;
  };
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
}

const FPS_CHOICES = [
  { value: 23.976, label: "23.976 fps (NTSC Film / Blu-ray)" },
  { value: 24, label: "24.000 fps (True Cinema / Netflix)" },
  { value: 25, label: "25.000 fps (PAL / European TV & DVD)" },
  { value: 29.97, label: "29.970 fps (NTSC Broadcast)" },
  { value: 30, label: "30.000 fps (Web / 30p)" },
];

const SAMPLE_SRT = `1
00:00:12,400 --> 00:00:15,200
We need to sync these subtitles before movie night.

2
00:00:16,000 --> 00:00:19,500
PAL releases run 4.27% faster than 23.976 fps Blu-ray rips.

3
00:45:00,000 --> 00:45:03,800
By minute 45, a wrong framerate drifts by nearly two minutes!

4
01:30:00,000 --> 01:30:04,000
Converting 25 fps to 23.976 fps fixes drift across the whole film.
`;

export default function SubtitleFpsTool({ copy }: { copy: SubtitleToolCopy }) {
  const [input, setInput] = useState<string>(SAMPLE_SRT);
  const [fileName, setFileName] = useState<string>("subtitles.srt");
  const [sourceFps, setSourceFps] = useState<number>(25);
  const [targetFps, setTargetFps] = useState<number>(23.976);
  const [offsetMs, setOffsetMs] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const result = useMemo(
    () => convertSrt(input, sourceFps, targetFps, offsetMs),
    [input, sourceFps, targetFps, offsetMs]
  );

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setInput(reader.result);
        trackEvent("subtitle_fps_tool_upload", { size: file.size });
      }
    };
    reader.readAsText(file, "utf-8");
  };

  const handleCopy = async () => {
    if (!result.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      trackEvent("subtitle_fps_tool_copy", { cues: result.cueCount });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownload = () => {
    if (!result.output) return;
    const blob = new Blob([result.output], { type: "application/x-subrip;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const base = fileName.replace(/\.srt$/i, "");
    const suffix = sourceFps !== targetFps ? `.${targetFps}fps` : `.shifted`;
    a.href = url;
    a.download = `${base}${suffix}.srt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackEvent("subtitle_fps_tool_download", {
      sourceFps,
      targetFps,
      offsetMs,
      cues: result.cueCount,
    });
  };

  const applyPreset = (src: number, dst: number, shift: number, presetId: string) => {
    setSourceFps(src);
    setTargetFps(dst);
    setOffsetMs(shift);
    trackEvent("subtitle_fps_tool_preset", { preset: presetId });
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-gradient-to-b from-surface/60 via-background to-background">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary-400 transition-colors">
                  {copy.homeLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border">/</li>
              <li>
                <Link href="/guides" className="hover:text-primary-400 transition-colors">
                  {copy.toolsLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-border">/</li>
              <li className="text-foreground font-medium" aria-current="page">
                {copy.title}
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-semibold tracking-wider uppercase mb-5">
            <Subtitles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.12] mb-5">
            {copy.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-6">
            {copy.subtitle}
          </p>

          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3.5 py-2">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.privacyNote}</span>
          </div>
        </div>
      </section>

      {/* Main Tool */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Quick Presets */}
          <div className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-400 mb-3">
                {copy.presetsLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset(25, 23.976, 0, "pal-to-ntsc")}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    sourceFps === 25 && targetFps === 23.976 && offsetMs === 0
                      ? "bg-primary-500/20 border-primary-500 text-primary-200"
                      : "bg-surface border-border text-gray-300 hover:border-primary-500/50"
                  }`}
                >
                  {copy.presets.palToNtsc}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(23.976, 25, 0, "ntsc-to-pal")}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    sourceFps === 23.976 && targetFps === 25 && offsetMs === 0
                      ? "bg-primary-500/20 border-primary-500 text-primary-200"
                      : "bg-surface border-border text-gray-300 hover:border-primary-500/50"
                  }`}
                >
                  {copy.presets.ntscToPal}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(24, 23.976, 0, "cinema-to-ntsc")}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    sourceFps === 24 && targetFps === 23.976 && offsetMs === 0
                      ? "bg-primary-500/20 border-primary-500 text-primary-200"
                      : "bg-surface border-border text-gray-300 hover:border-primary-500/50"
                  }`}
                >
                  {copy.presets.cinemaToNtsc}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(23.976, 23.976, 1500, "shift-only")}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                    sourceFps === targetFps && offsetMs !== 0
                      ? "bg-primary-500/20 border-primary-500 text-primary-200"
                      : "bg-surface border-border text-gray-300 hover:border-primary-500/50"
                  }`}
                >
                  {copy.presets.shiftOnly}
                </button>
              </div>
            </div>

            {/* FPS & Offset Controls */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="source-fps"
                  className="block text-xs font-semibold text-gray-300 mb-1.5"
                >
                  {copy.sourceFpsLabel}
                </label>
                <select
                  id="source-fps"
                  value={sourceFps}
                  onChange={(e) => setSourceFps(parseFloat(e.target.value))}
                  className="w-full rounded-lg bg-surface border border-border px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary-500"
                >
                  {FPS_CHOICES.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="target-fps"
                  className="block text-xs font-semibold text-gray-300 mb-1.5"
                >
                  {copy.targetFpsLabel}
                </label>
                <select
                  id="target-fps"
                  value={targetFps}
                  onChange={(e) => setTargetFps(parseFloat(e.target.value))}
                  className="w-full rounded-lg bg-surface border border-border px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary-500"
                >
                  {FPS_CHOICES.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="offset-ms"
                  className="block text-xs font-semibold text-gray-300 mb-1.5"
                >
                  {copy.offsetLabel}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="offset-ms"
                    type="number"
                    step={100}
                    value={offsetMs}
                    onChange={(e) => setOffsetMs(parseInt(e.target.value || "0", 10))}
                    className="w-full rounded-lg bg-surface border border-border px-3 py-2.5 text-sm font-mono text-foreground focus:outline-none focus:border-primary-500"
                  />
                  <span className="text-xs text-muted-foreground font-mono">ms</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">{copy.offsetHint}</p>
              </div>
            </div>
          </div>

          {/* Input & Output Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input */}
            <div className="rounded-2xl border border-border bg-surface-elevated p-5 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <label
                  htmlFor="srt-input"
                  className="text-sm font-semibold text-foreground flex items-center gap-2"
                >
                  <Clock className="w-4 h-4 text-primary-400" aria-hidden="true" />
                  <span>{copy.inputLabel}</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".srt,text/plain"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary-500/40 bg-primary-500/10 text-primary-300 text-xs font-medium hover:bg-primary-500/20 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.uploadButton}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setInput(SAMPLE_SRT);
                      setFileName("sample.srt");
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-border bg-surface text-gray-300 text-xs hover:text-foreground transition-colors"
                  >
                    {copy.loadSampleButton}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInput("")}
                    aria-label={copy.clearLabel}
                    className="p-1.5 rounded-lg border border-border bg-surface text-gray-400 hover:text-foreground transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <textarea
                id="srt-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={copy.inputPlaceholder}
                rows={13}
                className="w-full flex-1 rounded-xl bg-background border border-border p-3.5 font-mono text-xs text-gray-200 focus:outline-none focus:border-primary-500 resize-y"
              />
            </div>

            {/* Output */}
            <div className="rounded-2xl border border-border bg-surface-elevated p-5 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-foreground">
                  {copy.outputLabel}{" "}
                  <span className="text-xs font-normal text-emerald-300 ml-1">
                    ({result.cueCount} {copy.cuesDetected})
                  </span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!result.output}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface text-gray-200 text-xs font-medium hover:border-primary-500/60 disabled:opacity-40 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copied ? copy.copied : copy.copyButton}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={!result.output}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500 hover:bg-primary-600 text-primary-foreground text-xs font-semibold disabled:opacity-40 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.downloadButton}</span>
                  </button>
                </div>
              </div>

              {result.cueCount === 0 ? (
                <div className="flex-1 rounded-xl bg-background border border-border/70 p-6 flex flex-col items-center justify-center text-center text-muted-foreground gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-400" aria-hidden="true" />
                  <p className="text-xs sm:text-sm max-w-xs">{copy.emptyWarning}</p>
                </div>
              ) : (
                <textarea
                  readOnly
                  aria-label={copy.outputLabel}
                  value={result.output}
                  rows={13}
                  className="w-full flex-1 rounded-xl bg-background border border-emerald-500/30 p-3.5 font-mono text-xs text-emerald-200 focus:outline-none resize-y"
                />
              )}
            </div>
          </div>

          {/* Live Timestamp Diff Preview */}
          {result.cueCount > 0 && (
            <div className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6">
              <h2 className="text-lg font-bold text-foreground mb-4">{copy.previewTitle}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="py-2.5 px-3 font-semibold">#</th>
                      <th className="py-2.5 px-3 font-semibold">{copy.colBefore}</th>
                      <th className="py-2.5 px-3 font-semibold text-emerald-300">{copy.colAfter}</th>
                      <th className="py-2.5 px-3 font-semibold">{copy.colText}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {result.cues.slice(0, 8).map((cue, idx) => {
                      const next = result.convertedCues[idx];
                      return (
                        <tr key={cue.index}>
                          <td className="py-2.5 px-3 font-mono text-muted-foreground">{cue.index}</td>
                          <td className="py-2.5 px-3 font-mono text-gray-400 whitespace-nowrap">
                            {formatSrtTimestamp(cue.startMs)} → {formatSrtTimestamp(cue.endMs)}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-emerald-300 whitespace-nowrap">
                            {formatSrtTimestamp(next.startMs)} → {formatSrtTimestamp(next.endMs)}
                          </td>
                          <td className="py-2.5 px-3 text-gray-200">
                            {cue.text.replace(/\n/g, " ")}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CineRename CTA */}
          <div className="rounded-2xl border border-primary-500/30 bg-gradient-to-br from-primary-500/15 via-surface to-amber-500/10 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                {copy.cta.title}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">{copy.cta.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link
                href="/download"
                onClick={() => trackEvent("clic_subtitle_tool_cta", { action: "download" })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-amber-500 text-white font-semibold text-sm hover:from-primary-600 hover:to-amber-600 transition-all shadow-lg"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{copy.cta.button}</span>
              </Link>
              <Link
                href="/tools/plex-naming-generator"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-surface text-gray-200 font-semibold text-sm hover:border-primary-500/60 transition-all"
              >
                <span>{copy.cta.secondary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* FAQ */}
          {copy.faq.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface/50 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-5">{copy.faqTitle}</h2>
              <div className="space-y-3">
                {copy.faq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-xl border border-border/70 bg-background/60 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm sm:text-base text-foreground hover:text-primary-300 transition-colors"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-gray-300 leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
