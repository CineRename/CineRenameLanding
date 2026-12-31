export interface SrtCue {
  index: number;
  startMs: number;
  endMs: number;
  text: string;
}

export interface SrtConversionResult {
  cues: SrtCue[];
  convertedCues: SrtCue[];
  output: string;
  cueCount: number;
  firstOriginalStart: string | null;
  firstConvertedStart: string | null;
  lastOriginalEnd: string | null;
  lastConvertedEnd: string | null;
}

const TIMESTAMP_RE =
  /(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})/;

function toMs(h: string, m: string, s: string, ms: string): number {
  const paddedMs = ms.padEnd(3, "0").slice(0, 3);
  return (
    parseInt(h, 10) * 3_600_000 +
    parseInt(m, 10) * 60_000 +
    parseInt(s, 10) * 1_000 +
    parseInt(paddedMs, 10)
  );
}

export function formatSrtTimestamp(ms: number): string {
  const clamped = Math.max(0, Math.round(ms));
  const hours = Math.floor(clamped / 3_600_000);
  const minutes = Math.floor((clamped % 3_600_000) / 60_000);
  const seconds = Math.floor((clamped % 60_000) / 1_000);
  const millis = clamped % 1_000;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
}

export function parseSrt(input: string): SrtCue[] {
  const normalized = input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n{2,}/);
  const cues: SrtCue[] = [];

  for (const block of blocks) {
    const lines = block.split("\n");
    if (lines.length < 2) continue;

    let timeLineIdx = -1;
    let match: RegExpMatchArray | null = null;
    for (let i = 0; i < Math.min(lines.length, 2); i++) {
      const m = lines[i].match(TIMESTAMP_RE);
      if (m) {
        timeLineIdx = i;
        match = m;
        break;
      }
    }
    if (!match || timeLineIdx === -1) continue;

    const startMs = toMs(match[1], match[2], match[3], match[4]);
    const endMs = toMs(match[5], match[6], match[7], match[8]);
    const text = lines.slice(timeLineIdx + 1).join("\n").trim();
    if (!text) continue;

    cues.push({
      index: cues.length + 1,
      startMs,
      endMs: Math.max(endMs, startMs + 1),
      text,
    });
  }

  return cues;
}

export function convertSrt(
  input: string,
  sourceFps: number,
  targetFps: number,
  offsetMs: number
): SrtConversionResult {
  const cues = parseSrt(input);
  const ratio = sourceFps > 0 && targetFps > 0 ? sourceFps / targetFps : 1;

  const convertedCues: SrtCue[] = cues.map((cue, idx) => {
    const startMs = Math.max(0, Math.round(cue.startMs * ratio + offsetMs));
    const endMs = Math.max(startMs + 1, Math.round(cue.endMs * ratio + offsetMs));
    return {
      index: idx + 1,
      startMs,
      endMs,
      text: cue.text,
    };
  });

  const output = convertedCues
    .map(
      (cue) =>
        `${cue.index}\n${formatSrtTimestamp(cue.startMs)} --> ${formatSrtTimestamp(cue.endMs)}\n${cue.text}`
    )
    .join("\n\n");

  return {
    cues,
    convertedCues,
    output: output ? `${output}\n` : "",
    cueCount: cues.length,
    firstOriginalStart: cues[0] ? formatSrtTimestamp(cues[0].startMs) : null,
    firstConvertedStart: convertedCues[0]
      ? formatSrtTimestamp(convertedCues[0].startMs)
      : null,
    lastOriginalEnd: cues.length
      ? formatSrtTimestamp(cues[cues.length - 1].endMs)
      : null,
    lastConvertedEnd: convertedCues.length
      ? formatSrtTimestamp(convertedCues[convertedCues.length - 1].endMs)
      : null,
  };
}
