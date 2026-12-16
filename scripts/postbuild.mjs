// Post-process the static export:
// - remove the Next.js/React client runtime (pages are static; the theme scripts own the DOM)
// - remove RSC payload files that are only needed by the client router
// - unwrap the .ae-root wrapper div so markup matches the original theme exactly
import { readdirSync, readFileSync, writeFileSync, statSync, rmSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let pages = 0;
for (const file of walk(OUT)) {
  if (file.endsWith(".txt") && !file.endsWith("robots.txt")) {
    rmSync(file);
    continue;
  }
  if (!file.endsWith(".html")) continue;
  let html = readFileSync(file, "utf8");
  html = html
    // Next.js chunk scripts and their preloads
    .replace(/<script[^>]*src="\/_next\/[^"]*"[^>]*><\/script>/g, "")
    .replace(/<link[^>]*href="\/_next\/static\/chunks\/[^"]*"[^>]*\/?>/g, "")
    // inline flight-data / bootstrap scripts
    .replace(/<script>\(?self\.__next[\s\S]*?<\/script>/g, "")
    .replace(/<script>[^<]*__next_f[\s\S]*?<\/script>/g, "")
    .replace(/<script id="_R_">[\s\S]*?<\/script>/g, "")
    .replace(/<div hidden=""><!--\$--><!--\/\$--><\/div>/g, "")
    // React's automatic stylesheet preloads (the stylesheets themselves follow immediately)
    .replace(/<link rel="preload" href="[^"]+\.css(?:\?[^"]*)?" as="style"\/>/g, "")
    // Next's hidden template/announcer markup
    .replace(/<next-route-announcer[\s\S]*?<\/next-route-announcer>/g, "")
    // unwrap raw-html wrappers
    .replace(/<div class="ae-root">/g, "<!--ae-->");
  // remove the closing </div> that matches each opening wrapper: wrappers always end right before
  // a closing body script block, the next wrapper, or another component, so track with markers.
  html = unwrap(html);
  // drop duplicate <link> tags (React hoists resource hints, then renders them again)
  const seen = new Set();
  html = html.replace(/<link [^>]*\/?>/g, (tag) => {
    const key = /rel="preload"/.test(tag) ? (tag.match(/href="([^"]+)"/) || [tag])[0] : tag;
    return seen.has(key) ? "" : (seen.add(key), tag);
  });
  writeFileSync(file, html);
  pages++;
}

function unwrap(html) {
  let out = "";
  let i = 0;
  while (true) {
    const start = html.indexOf("<!--ae-->", i);
    if (start === -1) return out + html.slice(i);
    out += html.slice(i, start);
    // find matching </div> for the removed <div>
    let depth = 1;
    let j = start + "<!--ae-->".length;
    const re = /<div\b|<\/div>/g;
    re.lastIndex = j;
    let m;
    while ((m = re.exec(html))) {
      depth += m[0] === "</div>" ? -1 : 1;
      if (depth === 0) break;
    }
    if (!m) throw new Error("Unbalanced wrapper");
    out += html.slice(j, m.index);
    i = m.index + "</div>".length;
  }
}

// Leftover client runtime assets and Next's default 404 routes are not used
// (Apache serves /page-not-found/ for missing URLs, see public/.htaccess).
for (const p of ["_next", "404", "404.html", "_not-found"]) rmSync(join(OUT, p), { recursive: true, force: true });
console.log(`postbuild: cleaned ${pages} HTML files`);
