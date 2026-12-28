"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app-error]", error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink-deeper px-4 text-center text-text-ondark">
      <h1 className="font-heading text-2xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-sm text-text-dim-ondark">
        This page hit an unexpected error. Try again, or go back to chat.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-xl bg-marigold px-5 py-2.5 font-sans text-sm font-bold text-ink-deeper"
      >
        Try again
      </button>
    </main>
  );
}
