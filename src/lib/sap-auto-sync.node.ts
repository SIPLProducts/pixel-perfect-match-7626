import { definePlugin } from "nitro";
import { runAutomaticSapSync } from "@/lib/sap-auto-sync.server";

/** Node-server-only Nitro plugin: checks every 15 minutes whether a workspace's weekly SAP slot is due. */
export default definePlugin((nitro) => {
  let running = false;
  const tick = () => {
    if (running) return;
    running = true;
    void runAutomaticSapSync()
      .then(runs => { if (runs.length) console.info(`[SAP auto-sync] Finished ${runs.length} workspace(s)`); })
      .catch(error => console.error(`[SAP auto-sync] ${(error as Error).message}`))
      .finally(() => { running = false; });
  };
  const timer = setInterval(tick, 15 * 60 * 1000);
  timer.unref();
  nitro.hooks.hook("close", () => clearInterval(timer));
  tick();
});
