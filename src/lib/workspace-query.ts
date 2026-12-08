import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { getWorkspaceAssetPage, getWorkspaceData, type WorkspacePayload } from "@/lib/asset360.functions";
import { parentCategoryName } from "./category-schema";
import { WORKSPACE_FALLBACK_MS } from "./workspace-sync";
import { readRegisterCache, registerCacheKey, registerCacheEpoch, writeRegisterCache } from "./asset-device-cache";
export type WorkspaceAssets = Extract<WorkspacePayload, { needsOnboarding: false }>["assets"];
export const assetTotalKey = (userId: string) => ["workspace", userId, "asset-total"] as const;
export const assetPreviewKey = (userId: string) => ["workspace", userId, "asset-preview"] as const;
export const assetProgressKey = (userId: string) => ["workspace", userId, "asset-progress"] as const;
// Six requests at a time is the published runtime's connection limit.
const ASSET_PAGE = 1000; const ASSET_PARALLEL = 6;

export const workspaceQueryOptions = (userId: string) => queryOptions({
  queryKey: ["workspace", userId],
  queryFn: async (): Promise<WorkspacePayload> => {
    const response = (await getWorkspaceData()) as unknown as Response;
    if (!response.ok) throw new Error("Workspace could not be loaded");
    return response.json();
  },
  staleTime: 10_000,
  refetchInterval: WORKSPACE_FALLBACK_MS,
  refetchIntervalInBackground: false,
  refetchOnWindowFocus: "always",
  refetchOnReconnect: "always",
  retry: 1,
});

// Full figures/exports use only the completed collection; a separate preview shows the first page.
export const workspaceAssetsQueryOptions = (userId: string, organizationId: string, client: QueryClient) => queryOptions({
  queryKey: ["workspace", userId, "assets"],
  queryFn: async ({ signal }): Promise<WorkspaceAssets> => {
    const cacheKey = registerCacheKey(userId, organizationId); const epoch = registerCacheEpoch();
    const assetsKey = ["workspace", userId, "assets"] as const;
    const cached = client.getQueryData<WorkspaceAssets>(assetsKey) ? null : await readRegisterCache<WorkspaceAssets[number]>(cacheKey);
    if (signal.aborted) throw new Error("Asset loading cancelled");
    // The saved complete register shows immediately while fresh pages download behind it.
    if (cached) { client.setQueryData(assetsKey, cached); client.setQueryData(assetPreviewKey(userId), cached); client.setQueryData(assetTotalKey(userId), cached.length); }
    const workspace = client.getQueryData<WorkspacePayload>(["workspace", userId]);
    const details = workspace && !workspace.needsOnboarding ? workspace : null;
    const counts = new Map<string, number>();
    for (const entry of details?.qrPrintHistory ?? []) counts.set(entry.asset_id, (counts.get(entry.asset_id) ?? 0) + 1);
    async function page(offset: number, limit: number) {
      for (let attempt = 0; ; attempt += 1) {
        if (signal.aborted) throw new Error("Asset loading cancelled");
        try {
          const response = (await getWorkspaceAssetPage({ data: { offset, limit } })) as unknown as Response;
          if (!response.ok) throw new Error("Assets could not be loaded");
          const result = await response.json() as { assets: WorkspaceAssets; total: number | null };
          return { ...result, assets: result.assets.map(asset => ({ ...asset,
            qr_print_count: counts.get(asset.id) ?? 0,
            parent_category_name: parentCategoryName(details?.categories ?? [], asset.category_id),
          })) };
        } catch (error) {
          // One slow or dropped page must not discard the pages that already arrived.
          if (attempt >= 2 || signal.aborted) throw error;
          await new Promise(resolve => setTimeout(resolve, 800 * (attempt + 1)));
        }
      }
    }
    const first = await page(0, 100);
    if (signal.aborted) throw new Error("Asset loading cancelled");
    const assets = [...first.assets]; const total = first.total ?? first.assets.length;
    client.setQueryData(assetTotalKey(userId), total);
    if (!cached) { client.setQueryData(assetPreviewKey(userId), [...assets]); client.setQueryData(assetProgressKey(userId), { loaded: assets.length, total }); }
    for (let offset = 100; offset < total; offset += ASSET_PAGE * ASSET_PARALLEL) {
      const offsets = Array.from({ length: ASSET_PARALLEL }, (_, i) => offset + i * ASSET_PAGE).filter(value => value < total);
      const pages = await Promise.all(offsets.map(value => page(value, ASSET_PAGE)));
      if (signal.aborted) throw new Error("Asset loading cancelled");
      pages.forEach(result => assets.push(...result.assets));
      // Without a saved copy, rows appear on screen as each group of pages arrives.
      if (!cached) { client.setQueryData(assetPreviewKey(userId), [...assets]); client.setQueryData(assetProgressKey(userId), { loaded: assets.length, total }); }
    }
    if (signal.aborted) throw new Error("Asset loading cancelled");
    client.setQueryData(assetPreviewKey(userId), assets);
    client.setQueryData(assetProgressKey(userId), { loaded: assets.length, total });
    void writeRegisterCache(cacheKey, assets, epoch);
    return assets;
  },
  staleTime: 5 * 60_000,
  gcTime: 30 * 60_000,
  refetchInterval: WORKSPACE_FALLBACK_MS,
  refetchIntervalInBackground: false,
  refetchOnWindowFocus: false,
  retry: 1,
});
