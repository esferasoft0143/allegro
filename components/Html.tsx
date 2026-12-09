import { footerHtml, headerHtml } from "@/lib/html/chrome";

// Renders hand-written page markup (ported from the WordPress theme) exactly as written.
// The React runtime is stripped after export (scripts/postbuild.mjs), so the original
// theme scripts own the DOM in the browser.
export function RawHtml({ html }: { html: string }) {
  const full = html.replace("__HEADER__", headerHtml()).replace("__FOOTER__", footerHtml());
  return <div className="ae-root" dangerouslySetInnerHTML={{ __html: full }} />;
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function Stylesheets({ files }: { files: string[] }) {
  return (
    <>
      <link rel="preload" href="/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/fonts/cormorant-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      {["fonts", ...files, "site"].map((f) => (
        <link key={f} rel="stylesheet" href={`/css/${f}.css`} />
      ))}
    </>
  );
}

export function Scripts({ files }: { files: string[] }) {
  return (
    <>
      {files.map((f) => (
        <script key={f} src={`/js/${f}.js`} defer />
      ))}
    </>
  );
}
