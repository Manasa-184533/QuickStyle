"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
);

type Stage = "idle" | "uploading" | "inserting" | "done" | "error";

export default function ProductCreateForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);

  const [stage, setStage] = useState<Stage>("idle");
  const [error, setError] = useState<string | null>(null);
  const loading = stage === "uploading" || stage === "inserting";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (!name || !price || !file) {
      setError("Please fill all fields and choose an image.");
      return;
    }

    try {
      setStage("uploading");
      const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `${Date.now()}-${safe}`;
      const { data: uploaded, error: upErr } = await supabase
        .storage.from("products")
        .upload(path, file, { cacheControl: "3600", upsert: true });
      if (upErr) throw new Error(`Upload failed: ${upErr.message}`);

      const { data: pub } = supabase.storage.from("products").getPublicUrl(uploaded.path);
      const imageUrl = pub.publicUrl;

      setStage("inserting");
      const { error: insErr } = await supabase
        .from("products")
        .insert([{ name, price: Number(price), image_url: imageUrl }]);
      if (insErr) throw new Error(`Insert failed: ${insErr.message}`);

      setStage("done");
      setName("");
      setPrice("");
      setFile(null);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStage("idle"), 1500);
    } catch (err: any) {
      setStage("error");
      setError(err?.message || "Something went wrong.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 bg-white p-6 rounded-lg border max-w-md">
      <div>
        <label className="block text-sm font-medium mb-1">Product Name</label>
        <input
          className="w-full border rounded px-3 py-2 disabled:opacity-60"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Price (₹)</label>
        <input
          type="number"
          step="0.01"
          min="0"
          className="w-full border rounded px-3 py-2 disabled:opacity-60"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          required
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-2 rounded"
      >
        {stage === "uploading" && "Uploading image…"}
        {stage === "inserting" && "Saving product…"}
        {stage === "done" && "Saved!"}
        {stage === "idle" && "Create Product"}
        {stage === "error" && "Retry Save"}
      </button>

      {loading && (
        <p className="text-sm text-gray-600">
          {stage === "uploading" ? "Uploading image to storage…" : "Inserting product into database…"}
        </p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {stage === "done" && <p className="text-sm text-green-600">Product created successfully.</p>}
    </form>
  );
}
