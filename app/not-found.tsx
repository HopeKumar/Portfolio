import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050607] flex items-center justify-center px-6">
      <div className="text-center flex flex-col items-center">
        <div className="text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent leading-none select-none">
          404
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4 mt-2">
          Page Not Found
        </h2>
        <p className="text-gray-400 mb-8 max-w-md">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="flex items-center gap-2 px-6 py-3 bg-cyan-accent text-black font-bold uppercase tracking-wider text-xs rounded-full hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
