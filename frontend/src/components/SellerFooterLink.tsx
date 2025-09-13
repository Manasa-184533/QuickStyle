"use client";

import Link from "next/link";
import { useSellerStatus } from "../hooks/useSellerStatus";

export default function SellerFooterLink() {
  const { isSeller, isReady } = useSellerStatus();
  if (!isReady) return null;
  if (isSeller) return null;
  return (
    <li><Link href="/sell" className="hover:text-white">Become a Seller</Link></li>
  );
}


