"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type Product = {
  id: string | number;
  name: string;
  price: number;
  image_url: string | null;
};

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const toPublicUrl = (imageUrl: string | null) => {
    if (!imageUrl) return null;
    if (/^https?:\/\//i.test(imageUrl)) return imageUrl;
    const { data } = supabase.storage.from("products").getPublicUrl(imageUrl);
    return data.publicUrl ?? null;
  };

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from("products")
        .select("id,name,price,image_url")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setProducts((data ?? []).map((p) => ({ ...p, image_url: toPublicUrl(p.image_url) })));
    } catch (e: any) {
      setError(e.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return { products, loading, error, refresh: fetchAll };
}
