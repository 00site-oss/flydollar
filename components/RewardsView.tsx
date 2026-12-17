"use client";

import type { ViewId } from "@/lib/data";

const rewards = [
  { id: "paypal-5", name: "PayPal", amount: "$5", pts: "500 pts", logo: "PP" },
  { id: "paypal-10", name: "PayPal", amount: "$10", pts: "1000 pts", logo: "PP" },
  { id: "amazon-10", name: "Amazon", amount: "$10", pts: "1000 pts", logo: "A" },
  { id: "amazon-25", name: "Amazon", amount: "$25", pts: "2500 pts", logo: "A" },
  { id: "visa-25", name: "Visa", amount: "$25", pts: "2500 pts", logo: "V" },
  { id: "gift-50", name: "Gift Card", amount: "$50", pts: "5000 pts", logo: "GC" },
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
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-panel to-deep p-4 shadow-[0_4px_20px_rgba(0,0,0,.4)] transition-all hover:border-gold/60 hover:shadow-[0_8px_30px_rgba(233,194,122,.15)]"
          >
            {/* Logo area */}
            <div className="mb-3 flex h-16 items-center justify-center rounded-xl bg-black/30">
              <div className="flex size-12 items-center justify-center rounded-lg bg-gold/20 text-lg font-bold text-gold">
                {reward.logo}
              </div>
            </div>

            {/* Reward name */}
            <div className="text-center">
              <div className="text-sm font-medium text-[#b9b0c8]">{reward.name}</div>
              <div className="mt-0.5 text-xl font-bold text-gold">{reward.amount}</div>
              <div className="mt-1 text-[11px] tracking-wide text-[#9a8fb0] uppercase">{reward.pts}</div>
            </div>

            {/* Redeem button */}
            <button
              type="button"
              className="mt-4 w-full rounded-lg bg-gold py-2 text-xs font-bold tracking-wide text-deep transition-transform group-hover:scale-[1.02]"
            >
              REDEEM
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
