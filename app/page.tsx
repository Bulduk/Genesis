import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, TrendingUp, Zap } from "lucide-react";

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

      <section>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="text-primary" size={20} />
          <h2 className="text-lg font-semibold">Live Markets</h2>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="flex">
                <div className="w-2 bg-primary"></div>
                <CardContent className="p-4 flex-1">
                  <h3 className="font-medium text-sm mb-2">Bitcoin to hit $150k before end of year?</h3>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 py-1.5 rounded text-center text-xs font-bold">YES 62%</div>
                    <div className="flex-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 py-1.5 rounded text-center text-xs font-bold">NO 38%</div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>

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
