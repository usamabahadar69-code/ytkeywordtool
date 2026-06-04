import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, TrendingUp } from "lucide-react";
import { useState } from "react";
import type { EnhancedKeyword, KeywordMetrics } from "./KeywordList";

interface RelatedBlock {
  root: string;
  related: (string | EnhancedKeyword)[];
}

interface RelatedKeywordListProps {
  title: string;
  relatedBlocks: RelatedBlock[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export default function RelatedKeywordList({
  title,
  relatedBlocks,
  isLoading = false,
  emptyMessage = "Click 'Expand' to discover long-tail keyword variations.",
}: RelatedKeywordListProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (keyword: string, key: string) => {
    await navigator.clipboard.writeText(keyword);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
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

  const totalKeywords = relatedBlocks.reduce((sum, block) => sum + block.related.length, 0);

  if (isLoading) {
    return (
      <Card className="rounded-xl border-red-900/40 bg-gradient-to-br from-card via-card to-yellow-950/10">
        <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-4 border-b border-red-900/20">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-5 bg-red-950/20 animate-pulse rounded w-48" />
              <div className="border-l-2 border-red-500/40 pl-4 space-y-2">
                {[...Array(3)].map((_, j) => (
                  <div key={j} className="h-9 bg-red-950/20 animate-pulse rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-xl border-red-900/40 bg-gradient-to-br from-card via-card to-yellow-950/10 shadow-lg shadow-yellow-950/20">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 pb-4 border-b border-red-900/20">
        <CardTitle className="text-lg font-semibold bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">{title}</CardTitle>
        {totalKeywords > 0 && (
          <Badge variant="secondary" className="text-xs bg-yellow-950/40 text-red-400 border-yellow-900/40" data-testid="badge-count-related">
            {totalKeywords}
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        {relatedBlocks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8" data-testid="text-empty-related">
            {emptyMessage}
          </p>
        ) : (
          <div className="space-y-4">
            {relatedBlocks.map((block, blockIndex) => (
              <div key={blockIndex} className="space-y-2" data-testid={`related-block-${blockIndex}`}>
                <h4 className="text-sm font-semibold text-muted-foreground">
                  {block.root}
                </h4>
                <div className="border-l-2 border-red-500/40 pl-4 space-y-2">
                  {block.related.map((item, keywordIndex) => {
                    const key = `${blockIndex}-${keywordIndex}`;
                    const isEnhanced = typeof item === 'object' && 'keyword' in item;
                    const keyword = isEnhanced ? item.keyword : item;
                    const metrics = isEnhanced ? item.metrics : null;

                    return (
                      <div
                        key={key}
                        className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg hover-elevate transition-colors"
                        data-testid={`related-keyword-${key}`}
                      >
                        <div className="flex flex-col flex-1 gap-1.5 min-w-0">
                          <span className="text-sm font-medium truncate">{keyword}</span>
                          {metrics && (
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge 
                                variant="outline" 
                                className={`text-xs px-2 py-0 h-5 ${getCompetitionColor(metrics.competition)}`}
                                data-testid={`badge-competition-related-${key}`}
                              >
                                {metrics.competition} competition
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground" data-testid={`text-video-count-related-${key}`}>
                                <TrendingUp className="h-3 w-3" />
                                <span>{formatVideoCount(metrics.videoCount)} videos</span>
                              </div>
                            </div>
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleCopy(keyword, key)}
                          className="h-7 px-2 shrink-0"
                          data-testid={`button-copy-related-${key}`}
                        >
                          {copiedKey === key ? (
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
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
