import { analyzeSentiment } from './workers/sentiment';
import { fetchExternalOdds } from './workers/odds';
import { detectCategory } from './workers/category-detector';

export interface AnalysisResult {
  category: string;
  sentimentScore: number;
  trendVelocity: number;
  externalOdds: number | null;
  probability: number;
}

function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

export async function analyzeLink(url: string, contextText: string = ''): Promise<AnalysisResult> {
  // In a real scenario, we would scrape the URL here.
  // For now, we use the contextText or a dummy text.
  const textToAnalyze = contextText || url;
  
  const category = await detectCategory(textToAnalyze);
  const sentimentScore = await analyzeSentiment(textToAnalyze);
  const externalOdds = await fetchExternalOdds(textToAnalyze);
  
  // Dummy trend velocity between 0 and 1
  const trendVelocity = Math.random();
  
  // Calculate probability
  // probability = sigmoid(0.5 * sentiment + 0.3 * trend_velocity + 0.2 * odds)
  const oddsValue = externalOdds !== null ? externalOdds : 0.5;
  const rawScore = (0.5 * sentimentScore) + (0.3 * trendVelocity) + (0.2 * oddsValue);
  const probability = sigmoid(rawScore);
  
  return {
    category,
    sentimentScore,
    trendVelocity,
    externalOdds,
    probability
  };
}

export async function analyzeContent(url: string) {
  const analysis = await analyzeLink(url);
  return [
    {
      outcome: analysis.probability > 0.5 ? 'YES' : 'NO',
      confidence: Math.abs(analysis.probability - 0.5) * 2,
      reasoning: `Based on sentiment (${analysis.sentimentScore.toFixed(2)}) and trend velocity (${analysis.trendVelocity.toFixed(2)}).`
    }
  ];
}
