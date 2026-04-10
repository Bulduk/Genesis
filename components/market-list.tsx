"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useMarkets } from "@/hooks/use-markets";

export function MarketList() {
  const { markets } = useMarkets();

  return (
    <div className="space-y-3 mt-4">
      {markets.map((market) => {
        const yesProb = Math.round(market.probability * 100);
        const noProb = 100 - yesProb;

        return (
          <Card key={market.id} className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  {market.category}
                </span>
                <span className="text-xs font-medium text-muted-foreground transition-all duration-300">
                  Vol: ${(market.volume / 1000).toFixed(1)}k
                </span>
              </div>
              <h3 className="font-medium text-sm mb-3">{market.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-1 mr-4">
                  <div 
                    className="flex-1 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 py-1 rounded text-center text-xs font-bold transition-all duration-500"
                    style={{ opacity: 0.5 + (yesProb / 100) * 0.5 }}
                  >
                    Y {yesProb}¢
                  </div>
                  <div 
                    className="flex-1 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 py-1 rounded text-center text-xs font-bold transition-all duration-500"
                    style={{ opacity: 0.5 + (noProb / 100) * 0.5 }}
                  >
                    N {noProb}¢
                  </div>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {market.endTime ? `Ends in ${market.endTime}` : 'Ongoing'}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
