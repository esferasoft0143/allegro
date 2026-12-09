import { site } from "@/lib/site";

// Phase 1 holding page: confirms the build and deployment pipeline.
// Replaced by the full cinematic homepage in Phase 2.
export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          Aerospace · Defence · Space
        </p>
        <h1 className="mt-6 font-display text-6xl font-normal tracking-wide sm:text-8xl">
          ALLEGRO
        </h1>
        <p className="mx-auto mt-6 max-w-md text-mute">{site.tagline}</p>
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          New website in progress
        </p>
      </div>
    </main>
  );
}
