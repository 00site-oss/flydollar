import Icon from "./Icon";
import { cards, stats, type ViewId } from "@/lib/data";

const tiles = [
  { id: "quiz", label: "Fun Quiz" },
  { id: "rewards", label: "Rewards" },
  { id: "lets", label: "Lets" },
  { id: "start", label: "START" },
] as const;

export default function HomeView({ onSelect }: { onSelect: (view: ViewId) => void }) {
  const [tasks, earned] = stats;
  const [tip, activity] = cards;

  return (
    <div className="flex w-full max-w-[520px] flex-col gap-3.5 wide:max-w-none">
      {/* Stats: one card on phones (Earned first), two boxes on desktop */}
      <div className="flex items-center justify-around rounded-xl border border-gold/30 bg-gold/10 px-3 py-4 wide:order-2 wide:grid wide:grid-cols-2 wide:gap-3 wide:border-0 wide:bg-transparent wide:p-0">
        {[earned, tasks].map((stat) => {
          const isEarned = stat === earned;
          return (
            <div
              key={stat.label}
              className={`flex items-center gap-3 wide:justify-center wide:rounded-xl wide:border wide:border-line wide:bg-panel wide:p-4 ${
                isEarned ? "wide:order-2" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className={`flex size-11 items-center justify-center rounded-full p-[3px] wide:hidden ${
                  isEarned ? "bg-gold" : "bg-[conic-gradient(var(--color-gold)_65%,var(--color-line)_0)]"
                }`}
              >
                <div className="flex size-full items-center justify-center rounded-full bg-panel text-base font-bold text-gold">
                  {isEarned ? "$" : stat.value}
                </div>
              </div>
              <div className="wide:text-center">
                <strong className={`block text-xl leading-tight wide:text-2xl wide:text-gold ${isEarned ? "text-gold" : ""}`}>
                  {stat.value}
                </strong>
                <span className="text-xs text-[#b9b0c8] wide:text-[11px] wide:tracking-[.06em] wide:uppercase">
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 wide:order-1 wide:grid-cols-4">
        {tiles.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className="flex min-h-14 items-center gap-2.5 rounded-xl border border-line bg-panel px-3.5 text-sm font-bold hover:border-gold wide:min-h-[96px] wide:flex-col wide:justify-center wide:border-gold/60 wide:px-2"
          >
            <Icon name={id} className="size-5 shrink-0 stroke-[1.6] text-gold wide:size-7" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3.5 wide:order-3 wide:grid wide:grid-cols-2 wide:gap-3">
        <div className="flex gap-2.5 rounded-xl border border-gold/70 bg-gold/10 p-3.5 wide:border-line wide:bg-panel">
          <Icon name="info" className="size-[18px] shrink-0 stroke-[1.8] text-gold wide:hidden" />
          <div>
            <h3 className="mb-1 text-sm font-bold text-gold">{tip.title}</h3>
            <p className="text-[13px] text-[#ddd6e8]">{tip.body}</p>
          </div>
        </div>
        <div className="rounded-xl border border-line bg-panel p-3.5">
          <h3 className="mb-1 text-sm font-bold text-gold">{activity.title}</h3>
          <p className="text-[13px] text-[#ddd6e8]">{activity.body}</p>
        </div>
      </div>
    </div>
  );
}
