"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background text-primary px-6 text-center">
      <p className="font-mono text-xs tracking-widest text-secondary uppercase mb-3">
        Unexpected Error
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-medium mb-4">
        Something broke on this view.
      </h1>
      <p className="text-sm text-secondary max-w-md mb-8">
        Try reloading this section. If the problem persists, please reach out at{" "}
        <a href="mailto:mr.vinay9490@gmail.com" className="text-primary underline">
          mr.vinay9490@gmail.com
        </a>
        .
      </p>
      <button
        type="button"
        onClick={reset}
        className="px-6 min-h-[44px] bg-primary text-background font-mono text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
      >
        Try again
      </button>
    </main>
  );
}
