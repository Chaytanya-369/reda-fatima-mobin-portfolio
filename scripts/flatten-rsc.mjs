/**
 * Post-build fix for Next.js static export (runs automatically after `npm run build`).
 *
 * The export writes per-segment prefetch data in nested folders, e.g.
 *   out/work/gharq/__next.work/$d$slug/__PAGE__.txt
 * but the client router requests the flattened name
 *   out/work/gharq/__next.work.$d$slug.__PAGE__.txt
 * On a plain static host that 404s (and navigation falls back to a full page load).
 * This script writes a flattened copy next to each nested file. It changes nothing else.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
if (!fs.existsSync(out)) { console.log("flatten-rsc: no out/ folder, skipping"); process.exit(0); }

let copied = 0;
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      // flatten every file inside this __next.* folder into its parent directory
      const files = [];
      const collect = (d, rel) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          const r = rel ? `${rel}.${e.name}` : e.name;
          if (e.isDirectory()) collect(path.join(d, e.name), r);
          else files.push([path.join(d, e.name), r]);
        }
      };
      collect(p, "");
      for (const [src, rel] of files) {
        const dest = path.join(dir, `${entry.name}.${rel}`);
        if (!fs.existsSync(dest)) { fs.copyFileSync(src, dest); copied++; }
      }
    } else {
      walk(p);
    }
  }
};
walk(out);
console.log(`flatten-rsc: wrote ${copied} flattened prefetch file(s)`);
