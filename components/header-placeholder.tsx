import { Brand } from "@/components/brand";

export function HeaderPlaceholder() {
  return (
    <header className="eco-topbar" role="banner">
      <div className="eco-container eco-topbar-inner">
        <Brand href="/" />
        <div className="flex items-center gap-3 ml-auto">
          <div className="h-8 w-28 rounded-full bg-black/5 animate-pulse hidden sm:block" />
          <div className="h-8 w-20 rounded-full bg-black/5 animate-pulse hidden sm:block" />
          <div className="h-8 w-8 rounded-full bg-black/5 animate-pulse" />
        </div>
      </div>
    </header>
  );
}
