import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Error 404</p>
        <h1 className="mt-4 font-display text-5xl">Lost in orbit</h1>
        <p className="mt-4 text-mute">The page you were looking for doesn&rsquo;t exist.</p>
        <Link href="/" className="mt-8 inline-block bg-accent px-6 py-3 font-mono text-xs uppercase text-accent-deep">
          Back to home
        </Link>
      </div>
    </main>
  );
}
