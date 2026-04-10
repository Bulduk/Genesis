import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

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

      <div className="space-y-3 mt-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">Politics</span>
                <span className="text-xs font-medium text-muted-foreground">Vol: $24.5k</span>
              </div>
              <h3 className="font-medium text-sm mb-3">Will the next US election have record turnout?</h3>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-1 mr-4">
                  <div className="flex-1 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 py-1 rounded text-center text-xs font-bold">Y 45¢</div>
                  <div className="flex-1 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 py-1 rounded text-center text-xs font-bold">N 55¢</div>
                </div>
                <span className="text-xs text-muted-foreground">Ends in 2d</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
