import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-primary px-6 text-center">
      <p className="font-mono text-xs tracking-widest text-secondary uppercase mb-3">
        404 / Not Found
      </p>
      <h1 className="font-display text-5xl sm:text-6xl font-medium mb-4">
        Page not found.
      </h1>
      <p className="text-sm text-secondary max-w-md mb-8">
        The route you requested does not exist on this portfolio.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 min-h-[44px] bg-primary text-background font-mono text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
      >
        Back to Home
      </Link>
    </main>
  );
}
