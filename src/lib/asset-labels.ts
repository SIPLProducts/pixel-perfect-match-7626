import QRCode from "qrcode";
import { jsPDF } from "jspdf";
import { assetRegisterColumns, registerDisplayValue } from "./asset-register-columns";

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
};

export function labelLayout(size: LabelSize): LabelLayout {
  const { width, height } = labelSizes[size];
  if (size === "compact") return { width, height, paddingX: 2, paddingY: 1.8, gap: 2, qrSize: 20, idPt: 6.5, namePt: 5.2, metaPt: 4.6, lineHeightMm: 2.1, nameLines: 2 };
  if (size === "large") return { width, height, paddingX: 4, paddingY: 4, gap: 4, qrSize: 48, idPt: 11, namePt: 9, metaPt: 8, lineHeightMm: 4, nameLines: 2 };
  return { width, height, paddingX: 3, paddingY: 3, gap: 3, qrSize: 32, idPt: 8.5, namePt: 7, metaPt: 6.2, lineHeightMm: 3, nameLines: 2 };
}

export function labelMetaLines(asset: LabelAsset, _organization: string, size: LabelSize) {
  const date = asset.capitalization_date?.slice(0, 10);
  const capitalizedOn = date && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date.split("-").reverse().join("/")
    : date;
  return [
    asset.plant ? `Plant: ${asset.plant}` : "",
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
    const textWidth = layout.width - textX - layout.paddingX;
    let textY = layout.paddingY + layout.lineHeightMm;
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(layout.idPt);
    pdf.text(fitPdfLines(pdf, asset.asset_id, textWidth, 1), textX, textY);
    textY += layout.lineHeightMm + 0.5;
    pdf.setFont("helvetica", "bold"); pdf.setFontSize(layout.namePt);
    const nameLines = fitPdfLines(pdf, asset.name, textWidth, layout.nameLines);
    pdf.text(nameLines, textX, textY);
    textY += nameLines.length * layout.lineHeightMm + 0.5;
    pdf.setFont("helvetica", "normal"); pdf.setFontSize(layout.metaPt);
    for (const line of labelMetaLines(asset, organization, size)) {
      if (textY > layout.height - layout.paddingY) break;
      pdf.text(fitPdfLines(pdf, line, textWidth, 1), textX, textY);
      textY += layout.lineHeightMm;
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
    const meta = labelMetaLines(asset, organization, size);
    return `<article class="label"><img src="${qrImages[index]}" alt=""/><div class="details"><div class="asset-id">${escapeHtml(asset.asset_id)}</div><div class="asset-name">${escapeHtml(asset.name)}</div>${meta.map(line => `<div class="meta">${escapeHtml(line)}</div>`).join("")}</div></article>`;
  });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: ${layout.width}mm ${layout.height}mm; margin: 0; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; width: ${layout.width}mm; background: #fff; }
    .label { width: ${layout.width}mm; height: ${layout.height}mm; display: grid; grid-template-columns: ${layout.qrSize}mm minmax(0, 1fr); align-items: center; column-gap: ${layout.gap}mm; padding: ${layout.paddingY}mm ${layout.paddingX}mm; overflow: hidden; break-after: page; page-break-after: always; }
    .label:last-child { break-after: auto; page-break-after: auto; }
    .label img { display: block; width: ${layout.qrSize}mm; height: ${layout.qrSize}mm; }
    .details { min-width: 0; max-height: 100%; overflow: hidden; font-family: Arial, sans-serif; line-height: 1.2; color: #000; }
    .asset-id { font-size: ${layout.idPt}pt; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .asset-name { margin-top: 0.5mm; font-size: ${layout.namePt}pt; font-weight: 600; display: -webkit-box; -webkit-line-clamp: ${layout.nameLines}; -webkit-box-orient: vertical; overflow: hidden; }
    .meta { margin-top: 0.4mm; font-size: ${layout.metaPt}pt; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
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
