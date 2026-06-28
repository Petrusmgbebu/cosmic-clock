"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Clock = dynamic(() => import("@/components/clock/Clock"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      Loading Cosmic Clock...
    </div>
  ),
});

export default function Home() {
  return <Clock />;
}
