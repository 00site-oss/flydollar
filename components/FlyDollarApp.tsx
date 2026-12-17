"use client";

import { useState } from "react";
import Header from "./Header";
import HomeView from "./HomeView";
import NavButtons from "./NavButtons";
import SectionView from "./SectionView";
import UserBar from "./UserBar";
import { views, type ViewId } from "@/lib/data";

export default function FlyDollarApp() {
  const [view, setView] = useState<ViewId>("home");

  const select = (next: ViewId) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="relative w-full max-w-[980px] rounded-[10px] border border-line bg-page shadow-[0_8px_32px_rgba(0,0,0,.45)] *:relative *:z-1 wide:rounded-xl">
        {/* Faint logo watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute! inset-0 z-0! bg-[url(/logo.png)] bg-size-[340px] bg-position-[center_55%] bg-no-repeat opacity-[.07]"
        />
        <Header current={view} onSelect={select} />
        <UserBar />
        <main className="flex flex-col items-center px-4 pt-5 pb-8">
          {view === "home" ? (
            <HomeView onSelect={select} />
          ) : (
            <SectionView {...views[view]} onBack={() => select("home")} />
          )}
        </main>
      </div>
      <NavButtons
        current={view}
        onSelect={select}
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center gap-2 border-t-2 border-line bg-deep px-1.5 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))] wide:hidden"
      />
    </>
  );
}
