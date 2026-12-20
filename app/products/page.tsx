import { notFound } from 'next/navigation'
import React from 'react'
import ProductCart, { ProductType } from '../components/ProductCart'

export type response = {
  products:ProductType[]
}

async function ProductsPage() {
 
const res = await fetch('https://dummyjson.com/products',{cache:'no-store'})  
const data:response = await res.json()  

return !res.ok ? (
  notFound()
) : (
  <main className="min-h-screen bg-slate-950 px-5 py-16 text-white sm:px-8 lg:px-12">
    <div className="mx-auto max-w-7xl">

      {/* Header */}
      <div className="mb-12 text-center">
        <span className="inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
          Our Collection
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Discover Our <span className="text-violet-400">Products</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          Explore our collection and find the perfect products that match
          your style and needs.
        </p>
      </div>

      {/* Products Count */}
      <div className="mb-7 flex items-center justify-between border-b border-slate-800 pb-5">
        <h2 className="text-lg font-semibold text-white">
          All Products
        </h2>

        <span className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-slate-400">
          {data.products.length} Products
        </span>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.products.map((product) => (
          <ProductCart key={product.id} {...product} />
        ))}
      </div>

    </div>
  </main>
);

}

export default ProductsPage

