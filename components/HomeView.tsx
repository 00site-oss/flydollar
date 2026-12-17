"use client";

import { useState } from "react";
import Icon, { type IconName } from "./Icon";
import { cards, stats, type ViewId } from "@/lib/data";

const tiles = [
  { id: "quiz" as const, label: "Fun Quiz", icon: "quiz" as IconName },
  { id: "rewards" as const, label: "Rewards", icon: "rewards" as IconName },
  { id: "lets" as const, label: "Lets", icon: "lets" as IconName },
  { id: "start" as const, label: "START", icon: "start" as IconName },
];

const subTabs = ["All Actions", "Completed Tasks", "Earnings", "History"] as const;

const dummyCompleted = [
  { name: "Daily Trivia", detail: "Completed · +5 pts" },
  { name: "Brand Quiz", detail: "Completed · +10 pts" },
  { name: "Daily Check-in", detail: "Completed · +5 pts" },
];

const dummyEarnings = [
  { name: "Quizzes", detail: "$2.10" },
  { name: "Offers", detail: "$1.80" },
  { name: "Referrals", detail: "$0.60" },
];

const dummyHistory = [
  { name: "Fun Quiz completed", detail: "Today · +5 pts" },
  { name: "Reward redeemed", detail: "Yesterday · $5 PayPal" },
  { name: "Daily check-in", detail: "2 days ago · +5 pts" },
];

export default function HomeView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  const [tasks, earned] = stats;
  const [tip, activity] = cards;
  const [activeTab, setActiveTab] = useState<(typeof subTabs)[number]>("All Actions");

  return (
    <div className="flex w-full max-w-[720px] flex-col gap-5">
      {/* Sub navigation */}
      <div className="flex gap-1 overflow-x-auto rounded-xl bg-deep p-1 scrollbar-none">
        {subTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`relative shrink-0 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
              activeTab === tab
                ? "text-cream after:absolute after:bottom-1 after:left-1/2 after:h-[2px] after:w-6 after:-translate-x-1/2 after:bg-gold"
                : "text-[#b9b0c8] hover:text-cream"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "All Actions" && (
        <>
          {/* Action tiles */}
          <div className="grid grid-cols-2 gap-3 wide:grid-cols-4">
            {tiles.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                className="flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-panel px-3 py-4 text-sm font-bold transition-colors hover:border-gold hover:bg-panel/80"
              >
                <Icon name={icon} className="size-6 stroke-[1.6] text-gold" />
                {label}
              </button>
            ))}
          </div>

          {/* Stats - stacked on mobile, side-by-side on wide */}
          <div className="grid grid-cols-1 gap-3 wide:grid-cols-2">
            <div className="rounded-xl border border-line bg-panel px-4 py-5 text-center">
              <div className="text-2xl font-bold text-gold">{tasks.value}</div>
              <div className="mt-1 text-[11px] tracking-wider text-[#b9b0c8] uppercase">{tasks.label}</div>
            </div>
            <div className="rounded-xl border border-line bg-panel px-4 py-5 text-center">
              <div className="text-2xl font-bold text-gold">{earned.value}</div>
              <div className="mt-1 text-[11px] tracking-wider text-[#b9b0c8] uppercase">{earned.label}</div>
            </div>
          </div>

          {/* Tip + Activity - stacked on mobile */}
          <div className="grid grid-cols-1 gap-3 wide:grid-cols-2">
            <div className="flex gap-3 rounded-xl border border-gold/40 bg-gold/10 p-4">
              <Icon name="lightbulb" className="mt-0.5 size-5 shrink-0 text-gold" />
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
        </>
      )}

      {activeTab === "Completed Tasks" && (
        <div className="flex flex-col gap-2.5">
          {dummyCompleted.map(({ name, detail }) => (
            <div key={name} className="flex items-center justify-between rounded-xl border border-line bg-panel p-4">
              <strong className="text-gold">{name}</strong>
              <span className="text-[13px] text-[#b9b0c8]">{detail}</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === "Earnings" && (
        <div className="flex flex-col gap-2.5">
          {dummyEarnings.map(({ name, detail }) => (
            <div key={name} className="flex items-center justify-between rounded-xl border border-line bg-panel p-4">
              <strong className="text-gold">{name}</strong>
              <span className="text-[13px] font-bold text-gold">{detail}</span>
            </div>
          ))}
          <div className="mt-2 text-center text-sm text-[#b9b0c8]">Total earned: $4.50</div>
        </div>
      )}

      {activeTab === "History" && (
        <div className="flex flex-col gap-2.5">
          {dummyHistory.map(({ name, detail }) => (
            <div key={name} className="flex items-center justify-between rounded-xl border border-line bg-panel p-4">
              <strong>{name}</strong>
              <span className="text-[13px] text-[#b9b0c8]">{detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
