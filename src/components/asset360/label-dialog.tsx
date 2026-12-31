import { randomId } from "@/lib/uuid";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { Download, LoaderCircle, Printer, QrCode } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buildLabelsPdf, buildLabelsPrintDocument, labelLayout, labelTextLayout, labelQr, labelSizes, printLabelsInFrame, type LabelAsset, type LabelSize } from "@/lib/asset-labels";
import { getCwipLabels, recordCwipQrPrints } from "@/lib/cwip-qr.functions";
import { recordQrPrints } from "@/lib/asset360.functions";
import { deliverTrackedLabels } from "@/lib/qr-print-tracking";

export function LabelDialog({ open, onOpenChange, assets, organization, source = "assets" }: { source?: "assets" | "cwip"; open: boolean; onOpenChange: (value: boolean) => void; assets: LabelAsset[]; organization: string }) {
  const [size, setSize] = useState<LabelSize>("compact");
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const inProgress = useRef(false);
  const recordAsset = useServerFn(recordQrPrints);
  const recordCwip = useServerFn(recordCwipQrPrints);
  const prepareCwip = useServerFn(getCwipLabels);
  const record = source === "cwip" ? recordCwip : recordAsset;
  const queryClient = useQueryClient();
  const ready = assets.filter(asset => asset.asset_qr_codes?.token);
  const first = ready[0];
  const layout = labelLayout(size);
  const scale = size === "compact" ? 7.2 : size === "standard" ? 5.6 : 4.2;
  useEffect(() => {
    let cancelled = false;
    if (!open || !ready.length) { setPreviews({}); return; }
    setPreviews({});
    (async () => {
      const batchSize = 12;
      for (let i = 0; i < ready.length; i += batchSize) {
        const slice = ready.slice(i, i + batchSize);
        const entries = await Promise.all(slice.map(async asset => [asset.id, await labelQr(asset)] as const));
        if (cancelled) return;
        setPreviews(prev => ({ ...prev, ...Object.fromEntries(entries) }));
      }
    })().catch(() => { if (!cancelled) toast.error("Could not prepare QR preview"); });
    return () => { cancelled = true; };
  }, [open, assets]);
  async function exportLabels(print: boolean) {
    if (inProgress.current || !ready.length) return;
    if (ready.length > 500) { toast.error("Select up to 500 assets per label batch."); return; }
    inProgress.current = true; setBusy(true);
    try {
      const current = source === "cwip" ? await prepareCwip({data:{assetIds:ready.map(a=>a.id)}}) : ready;
      const operationId = randomId();
      await deliverTrackedLabels(async () => {
        if (print) {
          const html = await buildLabelsPrintDocument(current, size, organization);
          await printLabelsInFrame(html);
        } else {
          const pdf = await buildLabelsPdf(current, size, organization);
          await pdf.save(source === "cwip" ? "HBL-CWIP-QR-Labels.pdf" : "HBL-Asset360-QR-Labels.pdf", { returnPromise: true });
        }
      }, () => record({ data: { operationId, assetIds: ready.map(asset => asset.id), action: print ? "print" : "pdf" } }));
      void queryClient.invalidateQueries({ queryKey: ["workspace"] });
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not prepare labels"); }
    finally { inProgress.current = false; setBusy(false); }
  }
  async function downloadPng() {
    if (!first || inProgress.current) return;
    inProgress.current = true; setBusy(true);
    try {
      const current = source === "cwip" ? (await prepareCwip({data:{assetIds:[first.id]}}))[0]! : first;
      const link = document.createElement("a"); link.href = await labelQr(current); link.download = `${first.asset_id}-qr.png`;
      const operationId = randomId();
      await deliverTrackedLabels(() => link.click(), () => record({ data: { operationId, assetIds: [first.id], action: "png" } }));
      void queryClient.invalidateQueries({ queryKey: ["workspace"] });
    }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not download QR code"); }
    finally { inProgress.current = false; setBusy(false); }
  }
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl"><DialogHeader><DialogTitle>QR labels</DialogTitle></DialogHeader>
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground">{ready.length} {ready.length === 1 ? "asset" : "assets"} selected</p><Select value={size} onValueChange={value => setSize(value as LabelSize)}><SelectTrigger className="w-full sm:w-60" aria-label="Label size"><SelectValue/></SelectTrigger><SelectContent>{Object.entries(labelSizes).map(([key, value]) => <SelectItem key={key} value={key}>{value.name}</SelectItem>)}</SelectContent></Select></div>
    {assets.length !== ready.length && <p role="status" className="text-sm text-warning">{assets.length - ready.length} assets have no QR token and will not be included.</p>}
    {ready.length ? <div className="max-h-[52vh] space-y-3 overflow-y-auto pr-1">{ready.map(asset => {
      const src = previews[asset.id];
      const text = labelTextLayout(asset, size, organization);
      const length = (mm: number) => `${mm / layout.width * 100}cqw`;
      return <div key={asset.id} className="mx-auto overflow-hidden rounded border border-border bg-card shadow-xs" style={{ width: `${layout.width * scale}px`, maxWidth: "100%", containerType: "inline-size" }}><div style={{ aspectRatio: `${layout.width} / ${layout.height}`, padding: `${length(layout.paddingY)} ${length(layout.paddingX)}`, display: "grid", gridTemplateColumns: `${length(layout.qrSize)} minmax(0, 1fr)`, alignItems: "center", columnGap: length(layout.gap) }}>
        {src ? <img src={src} alt={`QR code for ${asset.asset_id}`} style={{ width: length(layout.qrSize), height: length(layout.qrSize) }} className="block shrink-0"/> : <div style={{ width: length(layout.qrSize), height: length(layout.qrSize) }} className="grid shrink-0 place-items-center"><LoaderCircle className="animate-spin"/></div>}
        <div className="min-w-0 text-foreground" style={{ height: length(text.heightMm), fontFamily: "Arial, Helvetica, sans-serif" }}>
          {text.blocks.map((block, index) => <div key={index} style={{ fontSize: length(block.fontPt * 25.4 / 72), fontWeight: block.bold ? 700 : 400, lineHeight: length(block.lineHeightMm), height: length(block.heightMm), marginBottom: length(layout.textGapMm), whiteSpace: "nowrap" }}>
            {block.lines.map((line, lineIndex) => <div key={lineIndex}>{line}</div>)}
          </div>)}
        </div>
      </div></div>;
    })}</div> : <div className="py-10 text-center text-muted-foreground"><QrCode className="mx-auto mb-3"/>No QR labels available for this selection.</div>}
    <div className="flex flex-wrap justify-end gap-2">{ready.length === 1 && <Button variant="outline" onClick={downloadPng} disabled={busy}><Download/>QR PNG</Button>}<Button variant="outline" onClick={() => exportLabels(false)} disabled={busy || !ready.length}><Download/>Download PDF</Button><Button onClick={() => exportLabels(true)} disabled={busy || !ready.length}>{busy ? <LoaderCircle className="animate-spin"/> : <Printer/>}Print labels</Button></div>
  </DialogContent></Dialog>;
}