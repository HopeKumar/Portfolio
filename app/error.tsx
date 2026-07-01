"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#050607] flex items-center justify-center px-6">
      <div className="text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          Something went wrong
        </h2>
        <p className="text-gray-400 mb-8 max-w-md">
          We apologize for the inconvenience. An unexpected error occurred while loading this page.
        </p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => reset()}
            className="flex items-center gap-2 px-6 py-3 bg-cyan-accent text-black font-bold uppercase tracking-wider text-xs rounded-full hover:bg-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 bg-white/5 text-white font-bold uppercase tracking-wider text-xs rounded-full hover:bg-white/10 transition-colors border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
