import Image from "next/image";
import NavButtons from "./NavButtons";
import type { ViewId } from "@/lib/data";

export default function Header({ current, onSelect }: { current: ViewId; onSelect: (view: ViewId) => void }) {
  return (
    <header className="rounded-t-[10px] border-b border-line bg-linear-to-b from-top to-deep wide:rounded-t-xl">
      <div className="flex flex-col px-5 wide:flex-row wide:items-center">
        <div className="flex justify-center pt-2.5 pb-1 wide:border-r-2 wide:border-line wide:py-3 wide:pr-6">
          <Image src="/logo.png" alt="FlyDollar" width={918} height={187} priority className="h-auto w-[150px] wide:w-[220px]" />
        </div>
        <NavButtons
          current={current}
          onSelect={onSelect}
          className="hidden flex-1 items-center justify-end gap-2 py-[18px] pl-7 wide:flex"
        />
      </div>
    </header>
  );
}
