import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export interface MarketData {
  id: string;
  title: string;
  probability: number;
  volume: number;
  category: string;
  status: string;
  endTime?: string;
}

// Initial dummy data for fallback
const DUMMY_MARKETS: MarketData[] = [
  {
    id: '1',
    title: 'Bitcoin to hit $150k before end of year?',
    probability: 0.62,
    volume: 124500,
    category: 'Crypto',
    status: 'OPEN',
  },
  {
    id: '2',
    title: 'Will AI agents manage 50% of prediction markets by 2027?',
    probability: 0.78,
    volume: 89200,
    category: 'Tech',
    status: 'OPEN',
  },
  {
    id: '3',
    title: 'Will the next US election have record turnout?',
    probability: 0.45,
    volume: 24500,
    category: 'Politics',
    status: 'OPEN',
    endTime: '2d',
  }
];

export function useMarkets() {
  const [markets, setMarkets] = useState<MarketData[]>(DUMMY_MARKETS);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Check if Supabase is configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey || supabaseUrl === 'YOUR_SUPABASE_URL') {
      console.log('Supabase not configured, using simulated real-time updates.');
      
      // Simulate real-time updates for demo purposes
      const interval = setInterval(() => {
        setMarkets(current => 
          current.map(market => {
            // Randomly update probability by small amounts (-0.05 to +0.05)
            const change = (Math.random() * 0.1) - 0.05;
            let newProb = market.probability + change;
            newProb = Math.max(0.01, Math.min(0.99, newProb)); // Clamp between 1% and 99%
            
            // Randomly increase volume
            const volIncrease = Math.floor(Math.random() * 1000);
            
            return {
              ...market,
              probability: newProb,
              volume: market.volume + volIncrease
            };
          })
        );
      }, 3000);
      
      return () => clearInterval(interval);
    }

    // Real Supabase implementation
    const supabase = createClient();
    
    const fetchMarkets = async () => {
      const { data, error } = await supabase
        .from('Market')
        .select('*, category:Category(name)')
        .eq('status', 'OPEN')
        .order('createdAt', { ascending: false });
        
      if (data && !error) {
        setMarkets(data.map(d => ({
          id: d.id,
          title: d.title,
          probability: d.probability,
          volume: d.volume || 0,
          category: d.category?.name || 'General',
          status: d.status
        })));
      }
    };

    fetchMarkets();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('public:Market')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'Market' },
        (payload) => {
          console.log('Real-time update received:', payload);
          setMarkets(current => 
            current.map(market => 
              market.id === payload.new.id 
                ? { ...market, probability: payload.new.probability, volume: payload.new.volume || market.volume }
                : market
            )
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'Market' },
        (payload) => {
          // Fetch the category name for the new market
          supabase.from('Category').select('name').eq('id', payload.new.categoryId).single()
            .then(({ data }) => {
              const newMarket: MarketData = {
                id: payload.new.id,
                title: payload.new.title,
                probability: payload.new.probability,
                volume: payload.new.volume || 0,
                category: data?.name || 'General',
                status: payload.new.status
              };
              setMarkets(current => [newMarket, ...current]);
            });
        }
      )
      .subscribe((status) => {
        setIsConnected(status === 'SUBSCRIBED');
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { markets, isConnected };
}
