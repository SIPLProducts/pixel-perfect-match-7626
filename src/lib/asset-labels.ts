import QRCode from "qrcode";
import { jsPDF } from "jspdf";
import { assetRegisterColumns, registerDisplayValue, registerRawValue } from "./asset-register-columns";

export type LabelAsset = {
  qr_kind?: "assets" | "cwip";
  id: string;
  asset_id: string;
  name: string;
  plant: string | null;
  company_code: string | null;
  serial_number: string | null;
  capitalization_date: string | null;
  asset_qr_codes: { token: string } | null;
};

export const labelSizes = {
  compact: { name: "Compact · 50 × 25 mm", width: 50, height: 25 },
  standard: { name: "Standard · 70 × 40 mm", width: 70, height: 40 },
  large: { name: "Large · 100 × 60 mm", width: 100, height: 60 },
} as const;
export type LabelSize = keyof typeof labelSizes;

export type LabelLayout = {
  width: number;
  height: number;
  paddingX: number;
  paddingY: number;
  gap: number;
  qrSize: number;
  idPt: number;
  namePt: number;
  metaPt: number;
  lineHeightMm: number;
  nameLines: number;
  textGapMm: number;
};

export function labelLayout(size: LabelSize): LabelLayout {
  const { width, height } = labelSizes[size];
  if (size === "compact") return { width, height, paddingX: 2, paddingY: 1.8, gap: 2, qrSize: 20, idPt: 6.5, namePt: 5.2, metaPt: 4.6, lineHeightMm: 2.1, nameLines: 2, textGapMm: 2 * 25.4 / 96 };
  if (size === "large") return { width, height, paddingX: 4, paddingY: 4, gap: 4, qrSize: 48, idPt: 11, namePt: 9, metaPt: 8, lineHeightMm: 4, nameLines: 2, textGapMm: 2 * 25.4 / 96 };
  return { width, height, paddingX: 3, paddingY: 3, gap: 3, qrSize: 32, idPt: 8.5, namePt: 7, metaPt: 6.2, lineHeightMm: 3, nameLines: 3, textGapMm: 2 * 25.4 / 96 };
}

export function labelMetaLines(asset: LabelAsset, _organization: string, size: LabelSize) {
  const date = asset.capitalization_date?.slice(0, 10);
  const capitalizedOn = date && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date.split("-").reverse().join("/")
    : date;
  const plantColumn = assetRegisterColumns.find(column => column.heading === "Plant")!;
  const plantNameColumn = assetRegisterColumns.find(column => column.heading === "Plant Name")!;
  const code = registerRawValue(asset as never, plantColumn);
  const name = registerRawValue(asset as never, plantNameColumn);
  const plant = [code, name].filter(Boolean).join(" - ");
  return [
    plant ? `Plant: ${plant}` : "",
    `Capitalized on: ${capitalizedOn || "—"}`,
    size === "compact" ? "" : `S.NO: ${asset.serial_number?.trim() || "—"}`,
  ].filter(Boolean);
}

export const ASSET_PUBLIC_ORIGIN = "https://qrmyassets.siplproducts.com";

function isPreviewOrDevHost(hostname: string) {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host.endsWith(".lovable.app") ||
    host.endsWith(".lovableproject.com")
  );
}

function parseHttpOrigin(value: string | undefined): URL | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed : null;
  } catch {
    return null;
  }
}

export function resolveAssetPublicOrigin(origin: string, configuredOrigin?: string) {
  const envOrigin = configuredOrigin ?? (import.meta as { env?: Record<string, string | undefined> }).env?.["VITE_PUBLIC_ASSET_ORIGIN"];
  const configured = parseHttpOrigin(envOrigin);
  if (configured) return configured.origin;
  const browser = parseHttpOrigin(origin);
  if (browser && !isPreviewOrDevHost(browser.hostname)) return browser.origin;
  return ASSET_PUBLIC_ORIGIN;
}

export function assetVerificationUrl(origin: string, token: string, configuredOrigin?: string) {
  // Self-hosted builds use their configured or browser origin; preview/dev hosts fall back to the canonical public origin.
  return new URL(`/a/${encodeURIComponent(token)}`, resolveAssetPublicOrigin(origin, configuredOrigin)).href;
}

const labelScanHeadings = ["Asset Description", "Asset Class Name", "Plant Name", "Profit Center", "Cost Center", "Supplier Name", "Capitalized On"] as const;

/** New labels contain their scan details directly, so scanning needs no server, sign-in or VPN. */
export function labelScanText(asset: LabelAsset) {
  return labelScanHeadings.map(heading => {
    const column = assetRegisterColumns.find(item => item.heading === heading);
    if (!column) throw new Error(`Missing QR scan field: ${heading}`);
    const value = registerDisplayValue(asset as never, column).replace(/\s+/g, " ").trim();
    return `${heading}: ${value || "—"}`;
  }).join("\n");
}

export async function labelQr(asset: LabelAsset) {
  if (!asset.asset_qr_codes?.token) throw new Error(`${asset.asset_id} has no QR token`);
  return QRCode.toDataURL(labelScanText(asset), { width: 600, margin: 1, errorCorrectionLevel: "M" });
}

function fitPdfLines(pdf: jsPDF, text: string, maxWidth: number, maxLines: number) {
  const lines = pdf.splitTextToSize(text, maxWidth) as string[];
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1] ?? "";
  while (last.length > 1 && pdf.getTextWidth(`${last}…`) > maxWidth) last = last.slice(0, -1);
  kept[maxLines - 1] = `${last.trimEnd()}…`;
  return kept;
}

export type LabelTextBlock = {
  kind: "id" | "name" | "meta";
  lines: string[];
  fontPt: number;
  bold: boolean;
  lineHeightMm: number;
  heightMm: number;
};

/** Measured once for every renderer: wrapped names are one block, each followed by 2px. */
export function labelTextLayout(asset: LabelAsset, size: LabelSize, organization: string) {
  const layout = labelLayout(size);
  const widthMm = layout.width - layout.paddingX * 2 - layout.qrSize - layout.gap;
  const pdf = new jsPDF({ unit: "mm" });
  const specs = [
    { kind: "id" as const, text: asset.asset_id, fontPt: layout.idPt, bold: true, maxLines: 1 },
    { kind: "name" as const, text: asset.name, fontPt: layout.namePt, bold: true, maxLines: layout.nameLines },
    ...labelMetaLines(asset, organization, size).map(text => ({ kind: "meta" as const, text, fontPt: layout.metaPt, bold: true, maxLines: 1 })),
  ];
  const blocks: LabelTextBlock[] = specs.map(spec => {
    pdf.setFont("helvetica", spec.bold ? "bold" : "normal");
    pdf.setFontSize(spec.fontPt);
    const measuredWidth = pdf.getTextWidth(spec.text);
    const fontPt = spec.kind === "meta" && measuredWidth > widthMm
      ? Math.max(spec.fontPt * 0.8, spec.fontPt * widthMm / measuredWidth)
      : spec.fontPt;
    pdf.setFontSize(fontPt);
    const lines = fitPdfLines(pdf, spec.text, widthMm, spec.kind === "meta" ? 2 : spec.maxLines);
    const lineHeightMm = Math.max(layout.lineHeightMm, fontPt * 25.4 / 72 * 1.2);
    return { kind: spec.kind, lines, fontPt, bold: spec.bold, lineHeightMm, heightMm: lines.length * lineHeightMm };
  });
  const heightMm = blocks.reduce((sum, block) => sum + block.heightMm + layout.textGapMm, 0);
  if (heightMm > layout.height - layout.paddingY * 2) throw new Error("Label text does not fit the selected sticker size");
  return { blocks, widthMm, heightMm, topMm: (layout.height - heightMm) / 2 };
}

export async function buildLabelsPdf(assets: LabelAsset[], size: LabelSize, organization: string) {
  if (!assets.length) throw new Error("Select at least one asset");
  const layout = labelLayout(size);
  const orientation = layout.width >= layout.height ? "landscape" : "portrait";
  const pdf = new jsPDF({ orientation, unit: "mm", format: [layout.width, layout.height], compress: true });
  for (let index = 0; index < assets.length; index++) {
    const asset = assets[index];
    if (!asset) continue;
    if (index > 0) pdf.addPage([layout.width, layout.height], orientation);
    const qrY = (layout.height - layout.qrSize) / 2;
    pdf.addImage(await labelQr(asset), "PNG", layout.paddingX, qrY, layout.qrSize, layout.qrSize);
    const textX = layout.paddingX + layout.qrSize + layout.gap;
    const text = labelTextLayout(asset, size, organization);
    let top = text.topMm;
    for (const block of text.blocks) {
      pdf.setFont("helvetica", block.bold ? "bold" : "normal");
      pdf.setFontSize(block.fontPt);
      for (const [lineIndex, line] of block.lines.entries()) {
        pdf.text(line, textX, top + lineIndex * block.lineHeightMm + block.fontPt * 25.4 / 72, { baseline: "alphabetic" });
      }
      top += block.heightMm + layout.textGapMm;
    }
  }
  return pdf;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

export async function buildLabelsPrintDocument(assets: LabelAsset[], size: LabelSize, organization: string) {
  if (!assets.length) throw new Error("Select at least one asset");
  const layout = labelLayout(size);
  const qrImages = await Promise.all(assets.map(labelQr));
  const labels = assets.map((asset, index) => {
    const text = labelTextLayout(asset, size, organization);
    return `<article class="label"><img src="${qrImages[index]}" alt=""/><div class="details" style="height:${text.heightMm}mm">${text.blocks.map(block => `<div class="text-block" style="font-size:${block.fontPt}pt;font-weight:${block.bold ? 700 : 400};line-height:${block.lineHeightMm}mm;height:${block.heightMm}mm">${block.lines.map(line => `<div>${escapeHtml(line)}</div>`).join("")}</div>`).join("")}</div></article>`;
  });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: ${layout.width}mm ${layout.height}mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: ${layout.width}mm; background: #fff; }
    .label { width: ${layout.width}mm; height: ${layout.height}mm; display: grid; grid-template-columns: ${layout.qrSize}mm minmax(0, 1fr); align-items: center; column-gap: ${layout.gap}mm; padding: ${layout.paddingY}mm ${layout.paddingX}mm; overflow: hidden; break-after: page; page-break-after: always; }
    .label:last-child { break-after: auto; page-break-after: auto; }
    .label img { display: block; width: ${layout.qrSize}mm; height: ${layout.qrSize}mm; }
    .details { min-width: 0; font-family: Arial, Helvetica, sans-serif; color: #000; }
    .text-block { margin: 0 0 ${layout.textGapMm}mm; white-space: nowrap; }
  </style></head><body>${labels.join("")}</body></html>`;
}

export function printLabelsInFrame(html: string) {
  return new Promise<void>((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0";
    let settled = false;
    const cleanup = () => frame.remove();
    const fail = (message: string) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      cleanup();
      reject(new Error(message));
    };
    const timer = window.setTimeout(() => fail("The print window did not open. Please use Download PDF instead."), 30000);
    frame.onload = () => {
      try {
        const printWindow = frame.contentWindow;
        if (!printWindow) throw new Error("Print frame unavailable");
        printWindow.focus();
        printWindow.print();
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        window.setTimeout(cleanup, 1000);
        resolve();
      } catch {
        fail("Your browser could not open the print window. Please use Download PDF instead.");
      }
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
  });
}
