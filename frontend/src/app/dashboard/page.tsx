"use client";

import { useSellerStatus } from "../../hooks/useSellerStatus";
import { useRouter } from "next/navigation";
import ProductCreateForm from "../../components/ProductCreateForm";
import ProductList from "../../components/ProductList";

export default function SellerDashboard() {
  const { isSeller, isReady } = useSellerStatus();
  const router = useRouter();

  if (!isReady) {
    return <div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>;
  }

  if (!isSeller) {
    router.push("/sell");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Seller Dashboard</h1>
          <p className="text-gray-600">Manage your products and inventory</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
            <ProductCreateForm />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Your Products</h2>
            <ProductList />
          </div>
        </div>
      </div>
    </div>
  );
}
