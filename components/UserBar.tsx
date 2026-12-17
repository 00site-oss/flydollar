"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { user } from "@/lib/data";

export default function UserBar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the balance menu on an outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // z-20 keeps the dropdown above the content below
    <div className="relative z-20! flex items-center justify-center gap-3 border-b border-line bg-black/15 px-4 py-3.5">
      <div ref={menuRef} className="relative">
        <button
          type="button"
          aria-haspopup="true"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5 text-[15px] font-bold wide:px-3 wide:py-2 wide:text-lg"
        >
          <span className="tracking-wide">
            <span className="text-gold">$</span> {user.balance}
          </span>
          <Icon name="chevron" className="size-3.5 stroke-2 text-gold" />
        </button>
        {open && (
          <div className="absolute top-[calc(100%+6px)] left-0 min-w-40 rounded-lg border border-gold bg-drop py-2.5 shadow-[0_10px_30px_rgba(0,0,0,.8)]">
            <div className="px-3.5 pt-1 pb-0.5 text-[11px] font-medium tracking-widest text-gold uppercase">PTS</div>
            <button type="button" className="block w-full px-3.5 py-2 text-left text-sm font-bold hover:bg-gold/10 hover:text-gold">
              {user.points}
            </button>
          </div>
        )}
      </div>
      <div className="flex size-[42px] shrink-0 items-center justify-center rounded-full bg-linear-to-b from-gold to-[#c49a5a] text-lg font-bold text-deep">
        {user.initial}
      </div>
      <span className="text-[17px] font-bold tracking-wide">{user.name}</span>
      <button
        type="button"
        aria-label="Log out"
        title="Log out"
        className="flex size-9 items-center justify-center rounded-lg border border-line bg-black/25 text-gold"
      >
        <Icon name="logout" className="size-[18px] stroke-2" />
      </button>
    </div>
  );
}
