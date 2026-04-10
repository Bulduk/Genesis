export async function detectCategory(text: string): Promise<string> {
  const lower = text.toLowerCase();
  if (lower.includes('music') || lower.includes('song') || lower.includes('album')) return 'Music';
  if (lower.includes('movie') || lower.includes('series') || lower.includes('film') || lower.includes('tv')) return 'Entertainment';
  if (lower.includes('sport') || lower.includes('game') || lower.includes('match') || lower.includes('team')) return 'Sports';
  if (lower.includes('crypto') || lower.includes('bitcoin') || lower.includes('eth')) return 'Crypto';
  if (lower.includes('politics') || lower.includes('election') || lower.includes('vote')) return 'Politics';
  
  return 'General Trends';
}
