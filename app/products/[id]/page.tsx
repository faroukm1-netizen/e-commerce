
import { notFound } from "next/navigation";
import Link from "next/link";
import { X } from "lucide-react";

type ProductProps = {
  params: Promise<{ id: string }>;
};

async function ProductDetails({ params }: ProductProps) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-white sm:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 rounded-3xl border border-slate-800 bg-slate-900 p-6 pt-16 shadow-2xl sm:p-10 sm:pt-16 lg:grid-cols-2">

        {/* Back Button */}
        <Link
          href="/products"
          aria-label="Back to products"
          className="absolute right-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 shadow-lg transition-all duration-300 hover:rotate-90 hover:border-red-500 hover:bg-red-500 hover:text-white"
        >
          <X size={22} strokeWidth={2.5} />
        </Link>

        {/* Product Image */}
        <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-2xl bg-slate-800 sm:h-112.5">
          <img
            src={data.thumbnail}
            alt={data.title}
            className="h-full w-full object-contain p-6"
          />
        </div>

        {/* Product Information */}
        <div>
          <span className="inline-block rounded-full bg-violet-500/10 px-4 py-2 text-sm font-medium capitalize text-violet-400">
            {data.category}
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
            {data.title}
          </h1>

          <div className="mt-5 flex items-center gap-2">
            <span className="text-xl text-yellow-400">★</span>
            <span className="text-slate-300">{data.rating}</span>
            <span className="text-sm text-slate-500">Product Rating</span>
          </div>

          <p className="mt-6 text-base leading-8 text-slate-400">
            {data.description}
          </p>

          <div className="mt-8 border-t border-slate-800 pt-6">
            <p className="text-sm text-slate-400">Price</p>
            <p className="mt-2 text-3xl font-bold text-violet-400">
              ${data.price}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <span className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300">
              Brand: {data.brand || "Generic"}
            </span>

            <span className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300">
              Stock: {data.stock}
            </span>
          </div>
        </div>

      </div>
    </main>
  );
}

export default ProductDetails;
