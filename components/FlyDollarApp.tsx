"use client";

import Image from "next/image";
import { useState } from "react";
import Header from "./Header";
import HomeView from "./HomeView";
import NavButtons from "./NavButtons";
import SectionView from "./SectionView";
import { Account, BalanceMenu } from "./UserBar";
import { views, type ViewId } from "@/lib/data";

export default function FlyDollarApp() {
  const [view, setView] = useState<ViewId>("home");

  const select = (next: ViewId) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="flex w-full max-w-[980px] rounded-2xl border border-gold/50 bg-page shadow-[0_8px_32px_rgba(0,0,0,.45)]">
        <Header current={view} onSelect={select} />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Desktop top bar */}
          <div className="hidden h-16 items-center justify-between border-b border-line px-5 wide:flex">
            <h1 className="text-lg font-bold">{view === "home" ? "Dashboard" : views[view].title}</h1>
            <BalanceMenu />
          </div>

          <main className="flex flex-col items-center p-4 wide:p-5">
            {/* Phone logo */}
            <Image src="/logo.png" alt="FlyDollar" width={918} height={187} priority className="mt-1 mb-5 h-auto w-[180px] wide:hidden" />

            {view === "home" ? (
              <HomeView onSelect={select} />
            ) : (
              <SectionView {...views[view]} onBack={() => select("home")} />
            )}

            {/* Phone balance and account */}
            <div className="mt-4 flex w-full max-w-[520px] items-center gap-3 border-t border-line pt-3.5 wide:hidden">
              <BalanceMenu up />
              <div className="flex-1">
                <Account />
              </div>
            </div>
          </main>
        </div>
      </div>
      <NavButtons current={view} onSelect={select} variant="tabs" />
    </>
  );
}
