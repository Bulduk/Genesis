import { Card, CardContent } from "@/components/ui/card";
import { Activity, Zap } from "lucide-react";
import { LiveMarkets } from "@/components/live-markets";

export default function Home() {
  return (
    <div className="p-4 pb-24 space-y-6">
      <header className="flex items-center justify-between pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight">CLAWES</h1>
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
          <Zap size={14} />
          <span>Live</span>
        </div>
      </header>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <Activity className="text-primary" size={20} />
          <h2 className="text-lg font-semibold">Pulse Feed</h2>
        </div>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Card key={i} className="bg-gradient-to-br from-card to-muted/50 border-muted">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Trending</span>
                  <span className="text-xs font-bold text-green-500">78% YES</span>
                </div>
                <p className="font-medium text-sm">Will AI agents manage 50% of prediction markets by 2027?</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <LiveMarkets />

      <section>
        <h2 className="text-lg font-semibold mb-3">Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {['Crypto', 'Politics', 'Sports', 'Tech'].map((cat) => (
            <div key={cat} className="bg-muted rounded-xl p-3 text-center text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
              {cat}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
