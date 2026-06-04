import type { EnhancedKeyword } from "@/components/KeywordList";

export async function fetchKeywordSuggestions(query: string): Promise<EnhancedKeyword[]> {
  const response = await fetch(`/api/keywords/suggest?q=${encodeURIComponent(query)}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch keyword suggestions");
  }
  
  const data = await response.json();
  return data.keywords;
}

export async function expandKeywords(rootKeywords: (string | EnhancedKeyword)[]): Promise<Array<{ root: string; related: EnhancedKeyword[] }>> {
  const extractKeyword = (item: string | EnhancedKeyword) => 
    typeof item === 'string' ? item : item.keyword;
  
  const keywords = rootKeywords.map(extractKeyword);

  const response = await fetch("/api/keywords/expand", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rootKeywords: keywords }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to expand keywords");
  }
  
  const data = await response.json();
  return data.blocks;
}
