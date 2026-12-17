"use client";

import Image from "next/image";
import type { ViewId } from "@/lib/data";

const rewards = [
  { id: "paypal-5", name: "PAYPAL", amount: "$5", pts: "500 pts" },
  { id: "paypal-10", name: "PAYPAL", amount: "$10", pts: "1000 pts" },
  { id: "amazon-10", name: "AMAZON", amount: "$10", pts: "1000 pts" },
  { id: "amazon-25", name: "AMAZON", amount: "$25", pts: "2500 pts" },
  { id: "visa-25", name: "VISA", amount: "$25", pts: "2500 pts" },
  { id: "gift-50", name: "GIFT CARD", amount: "$50", pts: "5000 pts" },
];

export default function RewardsView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  return (
    <div className="w-full max-w-[720px] pt-2 pb-5">
      <button
        type="button"
        onClick={() => onSelect("dashboard")}
        className="mb-5 inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 py-2 text-sm hover:border-gold hover:text-gold"
      >
        ← Back
      </button>

      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gold">Cash Out</h2>
        <p className="mt-1 text-sm text-[#b9b0c8]">Redeem your points for real rewards</p>
      </div>

      <div className="grid grid-cols-2 gap-3 wide:grid-cols-3">
        {rewards.map((reward) => (
          <div
            key={reward.id}
            className="relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-gold/40 bg-panel p-4"
          >
            {/* FD logo background watermark */}
            <Image
              src="/fd-logo.png"
              alt=""
              width={120}
              height={60}
              className="pointer-events-none absolute -right-2 -bottom-2 h-16 w-auto opacity-[0.08]"
            />

            {/* Brand name - large at top */}
            <div className="relative text-xl font-bold tracking-wide text-gold">{reward.name}</div>

            {/* Amount + points */}
            <div className="relative">
              <div className="text-2xl font-bold text-cream">{reward.amount}</div>
              <div className="text-[11px] tracking-wider text-[#9a8fb0] uppercase">{reward.pts}</div>
            </div>

            {/* REDEEM button - bottom right */}
            <button
              type="button"
              className="absolute right-3 bottom-3 z-10 rounded-md border border-gold bg-gold px-3 py-1.5 text-xs font-bold tracking-wide text-deep"
            >
              REDEEM
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
