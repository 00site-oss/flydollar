"use client";

import Image from "next/image";
import type { ViewId } from "@/lib/data";

export default function WelcomeView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  return (
    <div className="flex w-full max-w-[640px] flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <p className="text-lg font-medium text-gold">Welcome to</p>

      <div className="flex items-center gap-3">
        <Image src="/logo.png" alt="" width={56} height={56} className="h-14 w-auto" />
        <span className="text-4xl font-bold tracking-tight text-cream">
          Fly<span className="text-gold">Dollar</span>
        </span>
      </div>

      <p className="max-w-md text-base leading-relaxed text-[#ddd6e8]">
        Complete simple tasks, track your balance, and cash out anytime.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onSelect("dashboard")}
          className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-bold text-deep shadow-[0_0_20px_rgba(233,194,122,0.35)] transition-transform hover:scale-[1.02]"
        >
          Get Started →
        </button>
        <button
          type="button"
          onClick={() => onSelect("rewards")}
          className="rounded-lg border border-gold/70 px-5 py-2.5 text-sm font-bold text-gold transition-colors hover:bg-gold/10"
        >
          Explore Rewards
        </button>
      </div>
    </div>
  );
}
