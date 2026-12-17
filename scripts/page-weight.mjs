// Measures first-load transfer size (gzip) of a page: HTML + CSS + JS + preloaded images.
// Usage: node scripts/page-weight.mjs http://localhost:3000/ [more urls...]
// Lazy-loaded images below the fold are not counted (they don't load on first paint).
import { gzipSync } from "node:zlib";

async function size(url) {
  const res = await fetch(url, { headers: { "accept-encoding": "identity", accept: "image/avif,image/webp,*/*" } });
  const buf = Buffer.from(await res.arrayBuffer());
  const type = res.headers.get("content-type") ?? "";
  const compressible = /text|javascript|json|svg|css/.test(type);
  return { status: res.status, bytes: compressible ? gzipSync(buf).length : buf.length, html: type.includes("html") ? buf.toString() : "" };
}

for (const pageUrl of process.argv.slice(2)) {
  const page = await size(pageUrl);
  const origin = new URL(pageUrl).origin;
  const assets = new Set();
  for (const m of page.html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+\.(?:js|css)[^"]*)"/g)) assets.add(m[1]);
  for (const m of page.html.matchAll(/<link[^>]+rel="preload"[^>]+as="image"[^>]*>/g)) {
    const href = m[0].match(/href="([^"]+)"/)?.[1] ?? m[0].match(/imageSrcSet="([^" ]+)/i)?.[1];
    if (href) assets.add(href.replaceAll("&amp;", "&"));
  }
  let total = page.bytes;
  for (const a of assets) total += (await size(new URL(a, origin).href)).bytes;
  console.log(`${pageUrl}  status ${page.status}  ~${(total / 1024).toFixed(0)} KB first load (${assets.size} assets)`);
}
