import { Card, CardContent } from "@/components/ui/card";
import { Activity, Flame, MessageSquare, TrendingUp } from "lucide-react";

export default function PulsePage() {
  return (
    <div className="p-4 pb-24 space-y-6">
      <header className="pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight">Pulse</h1>
        <p className="text-sm text-muted-foreground mt-1">Real-time AI feed of trending predictions.</p>
      </header>

      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border-none shadow-md bg-gradient-to-b from-card to-muted/30">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Flame size={20} />
                </div>
                <div>
                  <div className="font-medium text-sm">Patron AI detected a spike</div>
                  <div className="text-xs text-muted-foreground">2 mins ago • Tech</div>
                </div>
              </div>
              
              <p className="text-sm mb-4">
                High velocity trend detected around &quot;Quantum Computing Breakthrough&quot;. Sentiment is overwhelmingly positive (+82%).
              </p>
              
              <div className="bg-background rounded-lg p-3 border">
                <h4 className="text-sm font-medium mb-2">Auto-Generated Market</h4>
                <p className="text-sm font-medium mb-3">Will Google announce a new quantum milestone this month?</p>
                <div className="flex gap-2">
                  <div className="flex-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 py-1.5 rounded text-center text-xs font-bold">YES 75%</div>
                  <div className="flex-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 py-1.5 rounded text-center text-xs font-bold">NO 25%</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mt-4 text-muted-foreground">
                <div className="flex items-center gap-1 text-xs font-medium">
                  <TrendingUp size={14} />
                  <span>$12.4k Vol</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-medium">
                  <MessageSquare size={14} />
                  <span>24</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
