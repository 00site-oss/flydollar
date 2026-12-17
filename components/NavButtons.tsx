import Icon from "./Icon";
import type { ViewId } from "@/lib/data";

const items = [
  { id: "home", label: "Home" },
  { id: "send", label: "Send" },
  { id: "cards", label: "Cards" },
  { id: "help", label: "Help" },
] as const;

type Props = { current: ViewId; onSelect: (view: ViewId) => void; variant: "top" | "tabs" };

const styles = {
  top: {
    nav: "hidden items-center gap-6 text-sm font-medium wide:flex",
    button:
      "relative py-1 text-[#b9b0c8] hover:text-cream aria-[current=page]:text-gold aria-[current=page]:after:absolute aria-[current=page]:after:bottom-[-8px] aria-[current=page]:after:left-0 aria-[current=page]:after:h-[2px] aria-[current=page]:after:w-full aria-[current=page]:after:bg-gold",
  },
  tabs: {
    nav: "fixed inset-x-0 bottom-0 z-50 flex justify-center gap-2 border-t border-line bg-deep px-1.5 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom,0px))] wide:hidden",
    button:
      "flex h-[58px] w-[72px] flex-col items-center justify-center gap-1 rounded-[10px] border border-line text-[11px] font-bold aria-[current=page]:border-gold aria-[current=page]:text-gold",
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
          aria-current={current === id ? "page" : undefined}
          className={styles[variant].button}
        >
          {variant === "tabs" && <Icon name={id} className="size-[18px] stroke-[1.8]" />}
          {label}
        </button>
      ))}
    </nav>
  );
}
