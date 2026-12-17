type Props = { title: string; items: [string, string][]; onBack: () => void };

export default function SectionView({ title, items, onBack }: Props) {
  return (
    <div className="w-full max-w-[520px] pt-2 pb-5">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 py-2 hover:border-gold hover:text-gold"
      >
        ← Back
      </button>
      <h2 className="mb-4 text-center text-2xl font-bold text-gold wide:hidden">{title}</h2>
      <div className="flex flex-col gap-2.5">
        {items.map(([name, detail]) => (
          <div key={name} className="flex items-center justify-between rounded-[10px] border border-line bg-black/20 p-3.5">
            <strong className="text-gold">{name}</strong>
            <span className="text-[13px] text-[#aaa]">{detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
