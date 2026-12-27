import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const require = createRequire(import.meta.url);
const vite = resolve(dirname(require.resolve("vite/package.json")), "bin/vite.js");
const output = resolve(process.env.QR_DIST_BUILD_DIR || "dist");
const result = spawnSync(process.execPath, [vite, "build", ...process.argv.slice(2)], {
  stdio: "inherit",
  env: { ...process.env, NITRO_PRESET: "node-server", QR_SELF_HOSTED_OUTPUT: output },
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
if (result.status !== 0) process.exit(result.status || 1);
if (!existsSync(resolve(output, "server/index.mjs")) || !existsSync(resolve(output, "public"))) {
  console.error("Build did not produce the complete Node server and public files; do not deploy it.");
  process.exit(1);
}
// PWA generation finishes after Nitro copies public files, so include its final output too.
const viteOutput = resolve("dist");
if (existsSync(viteOutput)) {
  for (const file of readdirSync(viteOutput)) {
    if (file === "sw.js" || /^workbox-.*\.js$/.test(file)) {
      copyFileSync(resolve(viteOutput, file), resolve(output, "public", file));
    }
  }
}
console.log(`Ready to deploy: ${output} (public/ and server/ together).`);
console.log("This is a Node server build, including when invoked as build:static; nginx must proxy to PM2.");