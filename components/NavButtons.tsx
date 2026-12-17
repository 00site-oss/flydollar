import Icon from "./Icon";
import type { ViewId } from "@/lib/data";

const items = [
  { id: "home", label: "Home" },
  { id: "send", label: "Send" },
  { id: "cards", label: "Cards" },
  { id: "help", label: "Help" },
] as const;

type Props = { current: ViewId; onSelect: (view: ViewId) => void; className: string };

export default function NavButtons({ current, onSelect, className }: Props) {
  return (
    <nav aria-label="Main" className={className}>
      {items.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          aria-current={current === id ? "page" : undefined}
          className="flex h-[62px] w-[68px] flex-none flex-col items-center rounded-[10px] border border-line bg-black/20 text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_2px_4px_rgba(0,0,0,.3)] transition-all hover:border-gold hover:text-gold aria-[current=page]:border-gold aria-[current=page]:text-gold"
        >
          <Icon name={id} className="my-1.5 size-5 stroke-[1.8]" />
          <span className="self-stretch border-t-2 border-line py-0.5">{label}</span>
        </button>
      ))}
    </nav>
  );
}
