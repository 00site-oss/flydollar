"use client";

import { useState } from "react";
import Header from "./Header";
import WelcomeView from "./WelcomeView";
import HomeView from "./HomeView";
import RewardsView from "./RewardsView";
import NavButtons from "./NavButtons";
import SectionView from "./SectionView";
import { views, type ViewId } from "@/lib/data";

export default function FlyDollarApp() {
  const [view, setView] = useState<ViewId>("home");

  const select = (next: ViewId) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex w-full max-w-[980px] flex-col overflow-hidden bg-page wide:rounded-2xl wide:border wide:border-gold/40 wide:shadow-[0_8px_32px_rgba(0,0,0,.45)]">
      <Header current={view} onSelect={select} />

      <main className="flex flex-1 flex-col items-center p-4 wide:p-6">
        {view === "home" && <WelcomeView onSelect={select} />}
        {view === "dashboard" && <HomeView onSelect={select} />}
        {view === "rewards" && <RewardsView onSelect={select} />}
        {view !== "home" && view !== "dashboard" && view !== "rewards" && (
          <SectionView {...views[view]} onBack={() => select("dashboard")} />
        )}
      </main>

      <NavButtons current={view} onSelect={select} variant="tabs" />
    </div>
  );
}
