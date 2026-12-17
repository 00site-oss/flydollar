import Icon from "./Icon";
import type { ViewId } from "@/lib/data";

const items = [
  { id: "home", label: "Home" },
  { id: "send", label: "Send" },
  { id: "cards", label: "Cards" },
  { id: "help", label: "Help" },
] as const;

type Props = { current: ViewId; onSelect: (view: ViewId) => void; variant: "sidebar" | "tabs" };

const styles = {
  sidebar: {
    nav: "flex flex-col gap-1 p-2.5",
    button:
      "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm hover:bg-panel aria-[current=page]:bg-panel aria-[current=page]:text-gold",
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
          <Icon name={id} className="size-[18px] stroke-[1.8]" />
          {label}
        </button>
      ))}
    </nav>
  );
}
