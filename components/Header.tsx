"use client";

import Image from "next/image";
import NavButtons from "./NavButtons";
import { BalanceMenu, Account } from "./UserBar";
import type { ViewId } from "@/lib/data";

export default function Header({ current, onSelect }: { current: ViewId; onSelect: (view: ViewId) => void }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-line px-4 wide:px-6">
      <div className="flex items-center gap-8">
        <Image src="/logo.png" alt="FlyDollar" width={140} height={28} priority className="h-7 w-auto" />
        <NavButtons current={current} onSelect={onSelect} variant="top" />
      </div>
      <div className="flex items-center gap-3">
        <BalanceMenu />
        <Account />
      </div>
    </header>
  );
}
