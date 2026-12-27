'use client';

import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-28 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#262230] bg-[#111018] text-amber-400">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h1 className="ot-metallic-text text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#92909F]">
        {error?.message || 'An unexpected error occurred while loading this page.'}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="ot-btn-primary inline-flex items-center gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Try again</span>
        </button>
        <Link href="/" className="ot-btn-secondary">
          Back home
        </Link>
      </div>
    </div>
  );
}
