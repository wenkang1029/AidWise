"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Redirect bare /donor/donate to the first campaign for demo flow
export default function DonatePage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/donor/donate/campaign-1");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-sm text-slate-500 animate-pulse">Loading campaign...</div>
    </div>
  );
}
