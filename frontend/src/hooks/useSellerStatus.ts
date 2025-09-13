"use client";

import { useEffect, useState, useCallback } from "react";

const SELLER_FLAG_KEY = "qs_isSeller";

export function useSellerStatus() {
  const [isSeller, setIsSeller] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    try {
      const flag = typeof window !== "undefined" ? window.localStorage.getItem(SELLER_FLAG_KEY) : null;
      setIsSeller(flag === "true");
    } catch {
      setIsSeller(false);
    } finally {
      setIsReady(true);
    }
  }, []);

  const setSeller = useCallback((value: boolean) => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(SELLER_FLAG_KEY, value ? "true" : "false");
      }
      setIsSeller(value);
    } catch {
      // ignore storage errors
    }
  }, []);

  return { isSeller, isReady, setSeller };
}


