"use client";

import Link from "next/link";
import { useSellerStatus } from "../hooks/useSellerStatus";

export default function BecomeSellerCTA() {
  const { isSeller, isReady } = useSellerStatus();

  if (!isReady) return null;
  if (isSeller) return null;

  return (
    <Link
      href="/sell"
      className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors"
    >
      🛍️ Become a Seller
    </Link>
  );
}


