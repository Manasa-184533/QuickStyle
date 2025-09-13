"use client";

import Image from "next/image";
import { useProducts } from "../hooks/useProducts";

export default function ProductList() {
  const { products, loading, error, refresh } = useProducts();

  if (loading) return <p className="text-gray-600">Loading products…</p>;
  if (error)
    return (
      <div className="text-red-600">
        {error} <button onClick={refresh} className="underline">Retry</button>
      </div>
    );

  if (products.length === 0) return <p className="text-gray-600">No products yet.</p>;

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <li key={p.id} className="bg-white rounded-lg shadow p-4">
          <div className="aspect-square bg-gray-100 rounded mb-3 overflow-hidden flex items-center justify-center">
            {p.image_url ? (
              <Image
                src={p.image_url}
                alt={p.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-400">No image</span>
            )}
          </div>
          <h3 className="font-semibold">{p.name}</h3>
          <p className="text-orange-600 font-bold">₹{p.price}</p>
        </li>
      ))}
    </ul>
  );
}
