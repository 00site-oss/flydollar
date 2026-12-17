"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { user } from "@/lib/data";

export function BalanceMenu({ up = false }: { up?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the menu on an outside click or Escape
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
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-gold/60 px-3 py-1.5 text-sm font-bold"
      >
        <span>
          <span className="text-gold">$</span> {user.balance}
        </span>
        <Icon name="chevron" className="size-3 stroke-2 text-gold" />
      </button>
      {open && (
        <div
          className={`absolute z-20 min-w-36 rounded-lg border border-gold bg-drop py-2 shadow-[0_10px_30px_rgba(0,0,0,.8)] ${
            up ? "bottom-[calc(100%+6px)] left-0" : "top-[calc(100%+6px)] right-0"
          }`}
        >
          <div className="px-3.5 pt-1 text-[11px] tracking-widest text-gold">PTS</div>
          <div className="px-3.5 py-1.5 text-sm font-bold">{user.points}</div>
        </div>
      )}
    </div>
  );
}

export function Account() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gold text-[13px] font-bold text-deep">
        {user.initial}
      </div>
      <span className="text-sm font-bold">{user.name}</span>
      <button type="button" aria-label="Log out" title="Log out" className="ml-auto rounded p-1 text-gold">
        <Icon name="logout" className="size-4 stroke-2" />
      </button>
    </div>
  );
}
