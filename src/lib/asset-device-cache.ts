// Optional short-lived device cache, read only after server-validated membership.
const DB = 'asset360-register-cache-v1'; const STORE = 'registers'; const TTL = 12 * 60 * 60_000;
let epoch = 0;
export const registerCacheEpoch = () => epoch;
export const registerCacheKey = (userId: string, organizationId: string) => `${userId}:${organizationId}`;
async function openCache(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => { request.result.createObjectStore(STORE); };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function readRegisterCache<T>(key: string): Promise<T[] | null> {
  try {
    const db = await openCache();
    try { return await new Promise((resolve, reject) => {
      const r = db.transaction(STORE).objectStore(STORE).get(key);
      r.onsuccess = () => {
        const entry = r.result as { savedAt?: number; rows?: T[] } | undefined;
        resolve(entry?.savedAt && Date.now() - entry.savedAt < TTL && Array.isArray(entry.rows) ? entry.rows : null);
      };
      r.onerror = () => reject(r.error);
    }); } finally { db.close(); }
  } catch { return null; }
}
async function mutateCache(action: (store: IDBObjectStore) => void, expectedEpoch: number) {
  try {
    const db = await openCache();
    try {
      if (epoch !== expectedEpoch) return;
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite'); action(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
      });
    } finally { db.close(); }
  } catch { /* Quota/private browsing cannot interrupt sign-in or loading. */ }
}
export const writeRegisterCache = <T>(key: string, rows: T[], expectedEpoch: number) => mutateCache(store => { store.put({ savedAt: Date.now(), rows }, key); }, expectedEpoch);
export function clearRegisterCache() { epoch += 1; return mutateCache(store => { store.clear(); }, epoch); }
