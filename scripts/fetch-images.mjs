// Downloads every image used by the site into /public so nothing is hot-linked.
// Skips files that already exist, so it is safe to run on every dev/build.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname } from 'node:path';

const manifest = JSON.parse(
  await readFile(new URL('./images.json', import.meta.url), 'utf8')
);
const root = new URL('../', import.meta.url);
const exists = (p) => access(p).then(() => true, () => false);

let failed = 0;
for (const { url, file } of manifest) {
  const dest = new URL(file, root);
  if (await exists(dest)) continue;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(dest.pathname), { recursive: true });
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`✔ ${file}`);
  } catch (err) {
    failed++;
    console.error(`✘ ${file} (${url}): ${err.message}`);
  }
}
if (failed) {
  console.error(`\n${failed} image(s) could not be downloaded. Copy them into public/images manually (see scripts/images.json).`);
  process.exitCode = 1;
}
