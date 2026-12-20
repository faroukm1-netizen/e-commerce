
import Link from "next/link";

 function Home() {
  return (
    <main className="flex min-h-screen items-center overflow-hidden bg-slate-950 px-5 py-16 text-white sm:px-10 lg:px-16">
      <section className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* Hero Content */}
        <div className="relative z-10">
          <span className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
            Discover Something New
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Find Your Next
            <span className="block bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Favorite Thing.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-400 sm:text-lg">
            Explore a curated collection of amazing products.
            Discover quality, style, and everything you love
            in one place.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-violet-700/30"
            >
              Explore Products
            </Link>

            <span className="text-sm text-slate-500">
              Find what you love.
            </span>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center">
          <div className="absolute inset-10 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="absolute h-72 w-72 rounded-full border border-violet-500/20 sm:h-96 sm:w-96" />

          <div className="absolute h-60 w-60 rounded-full border border-fuchsia-500/20 sm:h-80 sm:w-80" />

          <div className="relative flex h-64 w-64 rotate-[-8deg] items-center justify-center rounded-[2.5rem] border border-white/10 bg-linear-to-br from-violet-500/30 to-slate-900 p-8 shadow-2xl shadow-violet-950/50 backdrop-blur-xl transition-transform duration-500 hover:rotate-0 sm:h-80 sm:w-80">
            <div className="flex h-full w-full flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                  Your Collection
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-lg shadow-violet-400/50" />
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-violet-500/30 to-fuchsia-500/20 text-6xl shadow-inner sm:h-36 sm:w-36">
                  ✨
                </div>

                <h2 className="mt-6 text-xl font-bold sm:text-2xl">
                  Made for You
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Explore. Discover. Enjoy.
                </p>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-linear-to-r from-violet-500 to-fuchsia-400" />
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-12 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-3 shadow-xl backdrop-blur-lg sm:right-2">
            <p className="text-xs text-slate-400">Discover</p>
            <p className="mt-1 font-bold text-violet-400">Your Style</p>
          </div>

          <div className="absolute bottom-12 left-0 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-3 shadow-xl backdrop-blur-lg sm:left-2">
            <p className="text-xs text-slate-400">Something</p>
            <p className="mt-1 font-bold text-fuchsia-400">Special ✦</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home