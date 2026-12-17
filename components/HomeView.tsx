import Image from "next/image";
import Icon from "./Icon";
import { cards, stats, type ViewId } from "@/lib/data";

const tiles = [
  { id: "quiz", label: "Fun Quiz" },
  { id: "rewards", label: "Rewards" },
  { id: "lets", label: "Lets" },
  { id: "start", label: "START" },
] as const;

export default function HomeView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  return (
    <>
      <div className="mb-[18px] flex justify-center pb-3.5 wide:pb-0">
        <Image src="/logo.png" alt="FlyDollar" width={918} height={187} priority className="h-auto w-[180px] wide:w-60" />
      </div>

      <div className="grid w-full max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
        {tiles.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={`group flex min-h-[90px] flex-col items-center justify-center gap-2 bg-page font-bold text-[#e8d5b5] -outline-offset-4! wide:min-h-[110px] ${
              id === "start" ? "text-xl tracking-[.04em] wide:text-[17px]" : "text-lg tracking-wide wide:text-base"
            }`}
          >
            <Icon name={id} className="size-7 stroke-[1.6] text-[#c9a87a]" />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex w-full max-w-[520px] flex-col gap-3">
        <div className="grid grid-cols-2 gap-2.5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-black/15 p-2.5 text-center">
              <strong className="block text-lg text-gold">{s.value}</strong>
              <span className="text-[11px] tracking-[.06em] text-[#aaa] uppercase">{s.label}</span>
            </div>
          ))}
        </div>
        {cards.map((c) => (
          <div key={c.title} className="rounded-[10px] border border-line bg-black/20 px-4 py-3.5">
            <h3 className="mb-2 text-[15px] font-bold text-gold">{c.title}</h3>
            <p className="text-[13px] text-[#ddd]">{c.body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
