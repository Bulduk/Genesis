"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useMarkets } from "@/hooks/use-markets";
import { TrendingUp } from "lucide-react";

export function LiveMarkets() {
  const { markets, isConnected } = useMarkets();

  // Take only top 3 for the home page
  const displayMarkets = markets.slice(0, 3);

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-primary" size={20} />
          <h2 className="text-lg font-semibold">Live Markets</h2>
        </div>
        {isConnected && (
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Live</span>
          </div>
        )}
      </div>
      <div className="space-y-3">
        {displayMarkets.map((market) => {
          const yesProb = Math.round(market.probability * 100);
          const noProb = 100 - yesProb;
          
          return (
            <Card key={market.id} className="overflow-hidden transition-all duration-300">
              <div className="flex">
                <div className="w-2 bg-primary transition-colors duration-500"></div>
                <CardContent className="p-4 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider bg-muted px-1.5 py-0.5 rounded">
                      {market.category}
                    </span>
                    <span className="text-[10px] font-bold text-muted-foreground">
                      Vol: ${(market.volume / 1000).toFixed(1)}k
                    </span>
                  </div>
                  <h3 className="font-medium text-sm mb-3">{market.title}</h3>
                  <div className="flex gap-2">
                    <div 
                      className="flex-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 py-1.5 rounded text-center text-xs font-bold transition-all duration-500"
                      style={{ opacity: 0.5 + (yesProb / 100) * 0.5 }}
                    >
                      YES {yesProb}%
                    </div>
                    <div 
                      className="flex-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 py-1.5 rounded text-center text-xs font-bold transition-all duration-500"
                      style={{ opacity: 0.5 + (noProb / 100) * 0.5 }}
                    >
                      NO {noProb}%
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
