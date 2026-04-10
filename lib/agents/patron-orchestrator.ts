import { analyzeLink, analyzeContent, AnalysisResult } from './analysis-agent';
import { prisma } from "@/lib/prisma";

export type EventType = 'onTrendDetected' | 'onNewPost' | 'onUserSpike' | 'onPredictionCreated';

export interface SystemEvent {
  type: EventType;
  payload: any;
}

export async function handleContentSubmission(url: string, userId: string) {
  // 1. İçeriği kaydet (SQL: Contents Tablosu)
  const content = await prisma.content.create({
    data: { url, contentType: 'MUSIC', title: 'Pending Analysis...', categoryId: 'default' }
  });

  // 2. Analiz Ajanını tetikle
  const suggestions = await analyzeContent(url);

  // 3. Ajan Önerilerini Kaydet (SQL: AgentSuggestions Tablosu)
  await prisma.agentSuggestion.createMany({
    data: suggestions.map(s => ({
      betId: 'TBD', // Kullanıcı seçince Bet oluşacak
      agentName: 'Patron-Analysis-v1',
      suggestedOutcome: s.outcome,
      confidence: s.confidence,
      reasoning: s.reasoning
    }))
  });

  return { contentId: content.id, suggestions };
}

export class PatronOrchestrator {
  private static instance: PatronOrchestrator;
  
  private constructor() {}
  
  public static getInstance(): PatronOrchestrator {
    if (!PatronOrchestrator.instance) {
      PatronOrchestrator.instance = new PatronOrchestrator();
    }
    return PatronOrchestrator.instance;
  }
  
  public async handleEvent(event: SystemEvent) {
    console.log(`[Patron] Handling event: ${event.type}`, event.payload);
    
    switch (event.type) {
      case 'onNewPost':
        await this.processNewPost(event.payload);
        break;
      case 'onTrendDetected':
        await this.processTrend(event.payload);
        break;
      // Handle other events...
    }
  }
  
  private async processNewPost(payload: { url: string; content: string; userId: string }) {
    console.log(`[Patron] Processing new post from user ${payload.userId}`);
    
    // 1. Call Analysis Agent
    const analysis = await analyzeLink(payload.url, payload.content);
    
    console.log(`[Patron] Analysis complete:`, analysis);
    
    // 2. Decision Logic
    if (analysis.probability > 0.65 || analysis.probability < 0.35) {
      // High confidence -> Create Market
      console.log(`[Patron] High confidence (${analysis.probability.toFixed(2)}). Suggesting Market Creation.`);
      return { action: 'CREATE_MARKET', analysis };
    } else if (analysis.probability > 0.4 && analysis.probability < 0.6) {
      // Medium -> Suggest to users
      console.log(`[Patron] Medium confidence. Suggesting to users.`);
      return { action: 'SUGGEST_USER', analysis };
    } else {
      // Low -> Discard
      console.log(`[Patron] Low confidence. Discarding.`);
      return { action: 'DISCARD', analysis };
    }
  }
  
  private async processTrend(payload: { topic: string }) {
    console.log(`[Patron] Processing trend: ${payload.topic}`);
    // Logic for trend processing
  }
}

export const patron = PatronOrchestrator.getInstance();
