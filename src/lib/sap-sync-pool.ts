/** Drain in-flight saves before returning or throwing; never finalize with writes pending. */
export async function saveSapBatches(options: {
  count: number; committed: readonly number[]; stopped: () => boolean; save: (index: number) => Promise<void>;
}) {
  const committed = new Set(options.committed);
  let next = 0; let failed = false;
  const worker = async () => {
    while (!failed && !options.stopped() && next < options.count) {
      const index = next++;
      if (committed.has(index)) continue;
      try { await options.save(index); }
      catch (error) { failed = true; throw error; }
    }
  };
  const results = await Promise.allSettled([worker(), worker(), worker()]);
  const failure = results.find(result => result.status === 'rejected');
  if (failure?.status === 'rejected') throw failure.reason;
}
