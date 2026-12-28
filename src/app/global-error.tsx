"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-ink-deeper text-text-ondark">
        <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="font-heading text-2xl font-bold">BuyWise AI hit a snag</h1>
          <p className="max-w-md text-sm text-text-dim-ondark">
            An unexpected error stopped the app from rendering.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-marigold px-5 py-2.5 font-sans text-sm font-bold text-ink-deeper"
          >
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}
