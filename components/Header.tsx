"use client";

import Image from "next/image";
import Icon from "./Icon";
import NavButtons from "./NavButtons";
import { BalanceMenu, Account } from "./UserBar";
import type { ViewId } from "@/lib/data";

export default function Header({ current, onSelect }: { current: ViewId; onSelect: (view: ViewId) => void }) {
  return (
    <>
      {/* Main header bar */}
      <header className="flex h-14 items-center justify-between border-b border-line px-4 wide:h-16 wide:px-6">
        <div className="flex items-center gap-6 wide:gap-8">
          <Image src="/logo.png" alt="FlyDollar" width={200} height={40} priority className="h-9 w-auto wide:h-10" />
          <NavButtons current={current} onSelect={onSelect} variant="top" />
        </div>
        {/* Desktop: balance + account in header */}
        <div className="hidden items-center gap-3 wide:flex">
          <BalanceMenu />
          <Account />
        </div>
        {/* Mobile: hamburger */}
        <button
          type="button"
          aria-label="Menu"
          className="rounded p-1 text-gold wide:hidden"
          onClick={() => onSelect("home")}
        >
          <Icon name="menu" className="size-6 stroke-2" />
        </button>
      </header>

      {/* Mobile: balance + account row below header */}
      <div className="flex items-center justify-end gap-3 border-b border-line px-4 py-2 wide:hidden">
        <BalanceMenu />
        <Account />
      </div>
    </>
  );
}
