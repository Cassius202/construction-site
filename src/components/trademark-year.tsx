"use client";

import { useEffect, useState } from "react";

export function TrademarkYear() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <>{new Date().getFullYear()}</>;
}
