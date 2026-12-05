/**
 * ONE-TIME IMPORT — copies the website's current content and images into Sanity.
 *
 *   cd studio
 *   npx sanity login          (once)
 *   npm run migrate
 *
 * Safe to re-run: images are de-duplicated by Sanity, and documents are only
 * created if they do not exist yet (it never overwrites edits made in the Studio).
 * Pass --replace to overwrite existing documents with the built-in content.
 */
import fs from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { buildDocs, mediaIds } from "./build-docs";
import manifest from "../../src/content/media.generated.json";

type Entry = { src: string; widths: number[] };
const client = getCliClient({ apiVersion: "2025-02-19" });
const replace = process.argv.includes("--replace");
const publicDir = path.resolve(process.cwd(), "..", "public");

async function main() {
  const ids = mediaIds();
  console.log(`Uploading ${ids.length} images…`);
  const assetIds: Record<string, string> = {};
  for (const id of ids) {
    const e = (manifest as Record<string, Entry>)[id];
    if (!e) throw new Error(`Unknown media id ${id}`);
    const file = path.join(publicDir, `${e.src}-${e.widths[e.widths.length - 1]}.webp`);
    const doc = await client.assets.upload("image", fs.createReadStream(file), { filename: `rfm-local--${id}.webp` });
    assetIds[id] = doc._id;
    process.stdout.write(".");
  }
  console.log("\nCreating documents…");
  const docs = buildDocs((id) => assetIds[id]) as { _id: string; _type: string; [k: string]: unknown }[];
  const tx = client.transaction();
  for (const d of docs) (replace ? tx.createOrReplace(d) : tx.createIfNotExists(d));
  await tx.commit();
  console.log(`Done: ${docs.length} documents (settings, home page, ${docs.filter((d) => d._type === "project").length} projects, ${docs.filter((d) => d._type === "article").length} articles).`);
}

main().catch((e) => { console.error(e); process.exit(1); });
