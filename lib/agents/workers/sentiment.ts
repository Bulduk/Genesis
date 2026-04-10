export async function analyzeSentiment(text: string): Promise<number> {
  // Dummy logic: return a score between -1 and 1 based on length and some keywords
  let score = 0;
  const lower = text.toLowerCase();
  
  if (lower.includes('good') || lower.includes('great') || lower.includes('awesome') || lower.includes('bullish')) score += 0.5;
  if (lower.includes('bad') || lower.includes('terrible') || lower.includes('awful') || lower.includes('bearish')) score -= 0.5;
  
  // Add some randomness for demo purposes
  score += (Math.random() * 0.4) - 0.2;
  
  return Math.max(-1, Math.min(1, score));
}
