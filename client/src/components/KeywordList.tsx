import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, TrendingUp } from "lucide-react";
import { useState } from "react";

export interface KeywordMetrics {
  videoCount: number;
  competition: 'low' | 'medium' | 'high';
}

export interface EnhancedKeyword {
  keyword: string;
  metrics: KeywordMetrics | null;
}

interface KeywordListProps {
  title: string;
  keywords: (string | EnhancedKeyword)[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export default function KeywordList({
  title,
  keywords,
  isLoading = false,
  emptyMessage = "No keywords yet. Enter a search term above to get started.",
}: KeywordListProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (keyword: string, index: number) => {
    await navigator.clipboard.writeText(keyword);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getCompetitionColor = (competition: 'low' | 'medium' | 'high') => {
    switch (competition) {
      case 'low':
        return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20';
      case 'high':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
    }
  };

  const formatVideoCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  if (isLoading) {
    return (
      <Card className="rounded-xl border-red-900/40 bg-gradient-to-br from-card via-card to-red-950/10">
        <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-4 border-b border-red-900/20">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-10 bg-red-950/20 animate-pulse rounded-lg"
            />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-red-900/40 bg-gradient-to-br from-card via-card to-red-950/10 shadow-lg shadow-red-950/20">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-4 border-b border-red-900/20">
        <CardTitle className="text-lg font-semibold bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">{title}</CardTitle>
        {keywords.length > 0 && (
          <Badge variant="secondary" className="text-xs bg-red-950/40 text-yellow-400 border-red-900/40" data-testid={`badge-count-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {keywords.length}
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        {keywords.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8" data-testid="text-empty-message">
            {emptyMessage}
          </p>
        ) : (
          <div className="space-y-2">
            {keywords.map((item, index) => {
              const isEnhanced = typeof item === 'object' && 'keyword' in item;
              const keyword = isEnhanced ? item.keyword : item;
              const metrics = isEnhanced ? item.metrics : null;

              return (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg hover-elevate transition-colors"
                  data-testid={`keyword-item-${index}`}
                >
                  <div className="flex flex-col flex-1 gap-1.5 min-w-0">
                    <span className="text-sm font-medium truncate">{keyword}</span>
                    {metrics && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge 
                          variant="outline" 
                          className={`text-xs px-2 py-0 h-5 ${getCompetitionColor(metrics.competition)}`}
                          data-testid={`badge-competition-${index}`}
                        >
                          {metrics.competition} competition
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground" data-testid={`text-video-count-${index}`}>
                          <TrendingUp className="h-3 w-3" />
                          <span>{formatVideoCount(metrics.videoCount)} videos</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleCopy(keyword, index)}
                    className="h-7 px-2 shrink-0"
                    data-testid={`button-copy-${index}`}
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="h-3 w-3 mr-1" />
                        <span className="text-xs">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        <span className="text-xs">Copy</span>
                      </>
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
