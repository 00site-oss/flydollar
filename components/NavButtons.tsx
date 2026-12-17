import Icon from "./Icon";
import type { ViewId } from "@/lib/data";

const items = [
  { id: "home" as const, label: "Home" },
  { id: "send" as const, label: "Send" },
  { id: "cards" as const, label: "Cards" },
  { id: "help" as const, label: "Help" },
] as const;

type Props = { current: ViewId; onSelect: (view: ViewId) => void; variant: "top" | "tabs" };

const styles = {
  top: {
    nav: "hidden items-center gap-6 text-sm font-medium wide:flex",
    button:
      "relative py-1 text-[#b9b0c8] hover:text-cream aria-[current=page]:text-gold aria-[current=page]:after:absolute aria-[current=page]:after:bottom-[-8px] aria-[current=page]:after:left-0 aria-[current=page]:after:h-[2px] aria-[current=page]:after:w-full aria-[current=page]:after:bg-gold",
  },
  tabs: {
    nav: "fixed inset-x-0 bottom-0 z-50 flex justify-around border-t border-line bg-deep px-2 pt-1.5 pb-[calc(8px+env(safe-area-inset-bottom,0px))] wide:hidden",
    button:
      "flex h-[52px] w-16 flex-col items-center justify-center gap-0.5 text-[10px] font-medium text-[#b9b0c8] aria-[current=page]:text-gold",
  },
};

export default function NavButtons({ current, onSelect, variant }: Props) {
  return (
    <nav aria-label="Main" className={styles[variant].nav}>
      {items.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          aria-current={current === id || (id === "home" && current === "dashboard") ? "page" : undefined}
          className={styles[variant].button}
        >
          {variant === "tabs" && <Icon name={id} className="size-5 stroke-[1.8]" />}
          {variant === "tabs" ? <span className="sr-only wide:not-sr-only">{label}</span> : label}
        </button>
      ))}
    </nav>
  );
}
