"use client";

import { useRouter } from "next/navigation";
import { useSellerStatus } from "../../hooks/useSellerStatus";

export default function BecomeSellerPage() {
  const router = useRouter();
  const { setSeller } = useSellerStatus();
  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Become a Seller</h1>
        <p className="text-gray-600 mb-8">
          Partner with QuickStyle and start selling to nearby customers with 30-minute delivery.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-50 rounded-lg p-6 border">
            <h2 className="text-lg font-semibold mb-2">Grow Sales</h2>
            <p className="text-gray-600 text-sm">Reach hyperlocal buyers looking for fast fashion delivery.</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6 border">
            <h2 className="text-lg font-semibold mb-2">Easy Onboarding</h2>
            <p className="text-gray-600 text-sm">Simple KYC and catalog upload to get started quickly.</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-6 border">
            <h2 className="text-lg font-semibold mb-2">Fast Payouts</h2>
            <p className="text-gray-600 text-sm">Transparent fees and timely settlements to your bank.</p>
          </div>
        </div>
        <form className="bg-white rounded-lg border p-6 space-y-4 max-w-xl" onSubmit={(e) => {
          e.preventDefault();
          setSeller(true);
          router.push("/");
        }}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
            <input className="w-full border rounded-md px-3 py-2" placeholder="e.g., Trendy Threads" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input className="w-full border rounded-md px-3 py-2" placeholder="e.g., Bengaluru" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
            <input type="email" className="w-full border rounded-md px-3 py-2" placeholder="you@store.com" />
          </div>
          <button type="submit" className="bg-orange-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-orange-600">
            Apply Now
          </button>
        </form>
      </section>
    </div>
  );
}


