"use client";

import Link from "next/link";
import { useSellerStatus } from "../hooks/useSellerStatus";

export default function DashboardLink() {
  const { isSeller, isReady } = useSellerStatus();

  if (!isReady) return null;
  if (!isSeller) return null;

  return (
    <Link href="/dashboard" className="text-orange-600 hover:text-orange-700 px-3 py-2 text-sm font-semibold">
      Dashboard
    </Link>
  );
}
