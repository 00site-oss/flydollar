// Desktop sidebar: logo, navigation, balance and account
import Image from "next/image";
import NavButtons from "./NavButtons";
import { Account } from "./UserBar";
import { user, type ViewId } from "@/lib/data";

export default function Header({ current, onSelect }: { current: ViewId; onSelect: (view: ViewId) => void }) {
  return (
    <header className="hidden w-[200px] shrink-0 flex-col border-r border-line bg-deep wide:flex wide:rounded-l-2xl">
      <div className="flex h-16 items-center justify-center border-b border-line px-4">
        <Image src="/logo.png" alt="FlyDollar" width={918} height={187} priority className="h-auto w-[140px]" />
      </div>
      <NavButtons current={current} onSelect={onSelect} variant="sidebar" />
      <div className="mt-auto flex flex-col gap-3 border-t border-line p-4">
        <div className="text-sm font-bold">
          <span className="mr-2 text-gold">$</span>
          {user.balance}
        </div>
        <Account />
      </div>
    </header>
  );
}
