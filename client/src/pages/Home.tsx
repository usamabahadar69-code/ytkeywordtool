import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import ActionBar from "@/components/ActionBar";
import KeywordList, { type EnhancedKeyword } from "@/components/KeywordList";
import RelatedKeywordList from "@/components/RelatedKeywordList";
import HelpTip from "@/components/HelpTip";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { fetchKeywordSuggestions, expandKeywords } from "@/lib/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [mainKeywords, setMainKeywords] = useState<EnhancedKeyword[]>([]);
  const [relatedBlocks, setRelatedBlocks] = useState<Array<{ root: string; related: EnhancedKeyword[] }>>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!query.trim()) return;
    
    setIsGenerating(true);
    setRelatedBlocks([]);
    
    try {
      const keywords = await fetchKeywordSuggestions(query);
      setMainKeywords(keywords);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch keyword suggestions. Please try again.",
        variant: "destructive",
      });
      setMainKeywords([]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExpand = async () => {
    if (!query.trim()) return;
    
    setIsExpanding(true);
    
    try {
      const keywords = mainKeywords.length > 0 ? mainKeywords : await fetchKeywordSuggestions(query);
      
      if (keywords.length === 0) {
        toast({
          title: "No keywords found",
          description: "No suggestions available to expand. Try a different search term.",
        });
        setIsExpanding(false);
        return;
      }
      
      const blocks = await expandKeywords(keywords);
      setRelatedBlocks(blocks);
      
      if (mainKeywords.length === 0) {
        setMainKeywords(keywords);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to expand keywords. Please try again.",
        variant: "destructive",
      });
      setRelatedBlocks([]);
    } finally {
      setIsExpanding(false);
    }
  };

  const handleCopyAll = async () => {
    const allKeywords = [
      ...mainKeywords.map(k => k.keyword),
      ...relatedBlocks.flatMap(block => block.related.map(k => k.keyword)),
    ];
    
    if (allKeywords.length === 0) {
      toast({
        title: "No keywords to copy",
        description: "Generate keywords first to copy them.",
        variant: "destructive",
      });
      return;
    }
    
    const text = allKeywords.join(", ");
    await navigator.clipboard.writeText(text);
    
    toast({
      title: "Copied to clipboard!",
      description: `${allKeywords.length} keywords copied in YouTube format.`,
    });
  };

  const totalKeywords = mainKeywords.length + relatedBlocks.reduce((sum, block) => sum + block.related.length, 0);

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <div className="sticky top-0 bg-black/80 backdrop-blur-md z-10 border-b border-red-900/30">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-red-500 via-yellow-400 to-red-600 bg-clip-text text-transparent" data-testid="text-title">
              YouTube SEO Keyword Tool
            </h1>
            <ThemeToggle />
          </div>
          <SearchInput
            value={query}
            onChange={setQuery}
            onGenerate={handleGenerate}
            onExpand={handleExpand}
            isGenerating={isGenerating}
            isExpanding={isExpanding}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 flex-1">
        <ActionBar
          onCopyAll={handleCopyAll}
          disabled={totalKeywords === 0}
          keywordCount={totalKeywords}
        />

        <div className="mt-8 space-y-6">
          <KeywordList
            title="Main Suggestions"
            keywords={mainKeywords}
            isLoading={isGenerating}
          />

          <RelatedKeywordList
            title="Related Keywords"
            relatedBlocks={relatedBlocks}
            isLoading={isExpanding}
          />

          <HelpTip />
        </div>
      </div>

      <Footer />
    </div>
  );
}
