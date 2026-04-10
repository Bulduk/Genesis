"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Link as LinkIcon, Sparkles, ArrowRight } from "lucide-react";
import { analyzeLink, AnalysisResult } from "@/lib/agents/analysis-agent";

export default function CreatePage() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!url) return;
    setIsAnalyzing(true);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const analysis = await analyzeLink(url);
      setResult(analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-4 pb-24 space-y-6">
      <header className="pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight">Create Market</h1>
        <p className="text-sm text-muted-foreground mt-1">Let the Patron AI analyze a trend and generate a market.</p>
      </header>

      <Card className="border-primary/20 shadow-sm">
        <CardContent className="p-5 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Social Media Link or Topic</label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input 
                placeholder="https://tiktok.com/... or 'AI Agents'" 
                className="pl-10"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
          </div>
          
          <Button 
            className="w-full gap-2" 
            onClick={handleAnalyze}
            disabled={!url || isAnalyzing}
          >
            {isAnalyzing ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                Analyzing...
              </div>
            ) : (
              <>
                <BrainCircuit size={18} />
                Analyze with Patron AI
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2">
            <Sparkles className="text-primary" size={20} />
            <h2 className="text-lg font-semibold">AI Analysis</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-muted/50">
              <CardContent className="p-4 text-center">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Category</div>
                <div className="font-semibold">{result.category}</div>
              </CardContent>
            </Card>
            <Card className="bg-muted/50">
              <CardContent className="p-4 text-center">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Sentiment</div>
                <div className={`font-semibold ${result.sentimentScore > 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {result.sentimentScore > 0 ? '+' : ''}{(result.sentimentScore * 100).toFixed(0)}%
                </div>
              </CardContent>
            </Card>
            <Card className="bg-muted/50">
              <CardContent className="p-4 text-center">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Velocity</div>
                <div className="font-semibold">{(result.trendVelocity * 100).toFixed(0)}/100</div>
              </CardContent>
            </Card>
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-4 text-center">
                <div className="text-xs text-primary-foreground/80 mb-1 uppercase tracking-wider">Probability</div>
                <div className="font-bold text-xl">{(result.probability * 100).toFixed(1)}%</div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-green-500/30 bg-green-50/50 dark:bg-green-950/20">
            <CardContent className="p-4">
              <h3 className="font-medium text-sm mb-2">Suggested Market</h3>
              <p className="text-sm font-medium mb-4">Will this trend reach 1M interactions within 7 days?</p>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                Create Market <ArrowRight size={16} />
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
