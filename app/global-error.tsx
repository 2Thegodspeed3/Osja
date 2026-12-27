'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen items-center justify-center bg-[#050507] px-4 text-[#F5F5F7] antialiased">
        <div className="w-full max-w-md rounded-2xl border border-[#262230] bg-[#111018] p-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#92909F]">
            {error?.message || 'OSJA hit an unexpected error loading the application.'}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7C3AED]"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
