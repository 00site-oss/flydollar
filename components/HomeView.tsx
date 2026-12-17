"use client";

import { useState } from "react";
import Icon from "./Icon";
import { cards, stats, type ViewId } from "@/lib/data";

const tiles = [
  { id: "quiz" as const, label: "Fun Quiz", icon: "quiz" },
  { id: "rewards" as const, label: "Rewards", icon: "rewards" },
  { id: "lets" as const, label: "Lets", icon: "lets" },
  { id: "start" as const, label: "START", icon: "start" },
];

const subTabs = ["All Actions", "Completed Tasks", "Earnings", "History"] as const;

export default function HomeView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  const [tasks, earned] = stats;
  const [tip, activity] = cards;
  const [activeTab, setActiveTab] = useState<(typeof subTabs)[number]>("All Actions");

  return (
    <div className="flex w-full max-w-[720px] flex-col gap-5">
      {/* Sub navigation */}
      <div className="flex gap-1 rounded-xl bg-deep p-1">
        {subTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              activeTab === tab
                ? "bg-panel text-cream"
                : "text-[#b9b0c8] hover:text-cream"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Action tiles */}
      <div className="grid grid-cols-2 gap-3 wide:grid-cols-4">
        {tiles.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className="flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-panel px-3 py-4 text-sm font-bold transition-colors hover:border-gold"
          >
            <Icon name={icon} className="size-6 stroke-[1.6] text-gold" />
            {label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-panel px-4 py-5 text-center">
          <div className="text-2xl font-bold text-gold">{tasks.value}</div>
          <div className="mt-1 text-[11px] tracking-wider text-[#b9b0c8] uppercase">{tasks.label}</div>
        </div>
        <div className="rounded-xl border border-line bg-panel px-4 py-5 text-center">
          <div className="text-2xl font-bold text-gold">{earned.value}</div>
          <div className="mt-1 text-[11px] tracking-wider text-[#b9b0c8] uppercase">{earned.label}</div>
        </div>
      </div>

      {/* Tip + Activity */}
      <div className="grid gap-3 wide:grid-cols-2">
        <div className="flex gap-3 rounded-xl border border-gold/40 bg-gold/10 p-4">
          <Icon name="info" className="mt-0.5 size-5 shrink-0 text-gold" />
          <div>
            <h3 className="mb-1 text-sm font-bold text-gold">{tip.title}</h3>
            <p className="text-[13px] leading-relaxed text-[#ddd6e8]">{tip.body}</p>
          </div>
        </div>
        <div className="rounded-xl border border-line bg-panel p-4">
          <h3 className="mb-1 text-sm font-bold text-gold">{activity.title}</h3>
          <p className="text-[13px] leading-relaxed text-[#ddd6e8]">{activity.body}</p>
        </div>
      </div>
    </div>
  );
}
