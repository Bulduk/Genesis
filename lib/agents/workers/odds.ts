export async function fetchExternalOdds(topic: string): Promise<number | null> {
  // Dummy logic: return a random probability between 0 and 1, or null if no odds found
  if (Math.random() > 0.7) return null; // 30% chance of no external odds
  
  return Math.random();
}
