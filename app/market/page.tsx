import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MarketList } from "@/components/market-list";

export default function MarketPage() {
  return (
    <div className="p-4 pb-24 space-y-4">
      <header className="pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight mb-4">Markets</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input placeholder="Search markets..." className="pl-10 bg-muted/50 border-none" />
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Trending', 'New', 'Closing Soon'].map((filter, i) => (
          <div key={filter} className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium ${i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
            {filter}
          </div>
        ))}
      </div>

      <MarketList />
    </div>
  );
}
