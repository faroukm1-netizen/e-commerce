
import Link from "next/link";
import { SearchX, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-16 text-white">
      <div className="w-full max-w-xl text-center">

        <div className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-violet-500/20 bg-violet-500/10 shadow-2xl shadow-violet-950/30">
          <SearchX size={64} className="text-violet-400" />

          <span className="absolute -right-2 top-3 h-4 w-4 rounded-full bg-fuchsia-400 shadow-lg shadow-fuchsia-400/50" />
        </div>

        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
          Error 404
        </p>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          Oops! The page youre looking for doesnt exist
          or may have been moved. Lets get you back on track.
        </p>

        <Link
          href="/"
          className="mx-auto mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-slate-600">
            Dont worry, theres plenty to discover.
          </p>
        </div>

      </div>
    </main>
  );
}
