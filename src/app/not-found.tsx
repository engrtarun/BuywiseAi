import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink-deeper px-4 text-center text-text-ondark">
      <p className="font-mono text-sm text-marigold">404</p>
      <h1 className="font-heading text-3xl font-bold">Page not found</h1>
      <p className="max-w-md text-sm text-text-dim-ondark">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-marigold px-5 py-2.5 font-sans text-sm font-bold text-ink-deeper"
      >
        Back to chat
      </Link>
    </main>
  );
}
