
import Link from "next/link";

export type ProductType = {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  thumbnail: string;
};

function ProductCart({
  id,
  title,
  category,
  price,
  rating,
  thumbnail,
}: ProductType) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/20">
      {/* Product Image */}
     <div className="relative h-56 overflow-hidden bg-slate-800">
  <img
    src={thumbnail}
    alt={title}
    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
  />



  <span className="absolute left-3 top-3 z-10 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-medium capitalize text-violet-300 backdrop-blur-md">
    {category}
  </span>
</div>

      {/* Product Info */}
      <div className="p-5">
        <h2 className="truncate text-lg font-semibold text-white transition-colors group-hover:text-violet-400">
          {title}
        </h2>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-xl font-bold text-violet-400">
            ${price}
          </p>

          <div className="flex items-center gap-1 text-sm text-slate-300">
            <span className="text-yellow-400">★</span>
            <span>{rating}</span>
          </div>
        </div>

        {/* Details Link */}
        <Link
          href={`/products/${id}`}
          className="mt-5 flex w-full items-center justify-center rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-violet-500"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCart;
