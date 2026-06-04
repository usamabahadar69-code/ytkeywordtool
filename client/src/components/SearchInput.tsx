import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  onExpand: () => void;
  isGenerating: boolean;
  isExpanding: boolean;
}

export default function SearchInput({
  value,
  onChange,
  onGenerate,
  onExpand,
  isGenerating,
  isExpanding,
}: SearchInputProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isGenerating) {
      onGenerate();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-400" />
        <Input
          type="text"
          placeholder="Type a keyword..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          className="pl-10 h-12 border-red-900/40 focus-visible:ring-red-500 bg-black/40 text-white placeholder:text-gray-400"
          data-testid="input-keyword"
        />
      </div>
      <div className="flex gap-3">
        <Button
          onClick={onGenerate}
          disabled={isGenerating || !value.trim()}
          className="flex-1 sm:flex-none h-12 px-6 bg-gradient-to-r from-red-600 to-red-500 shadow-lg shadow-red-950/50"
          data-testid="button-generate"
        >
          <Search className="h-4 w-4 mr-2" />
          {isGenerating ? "Generating..." : "Generate"}
        </Button>
        <Button
          onClick={onExpand}
          disabled={isExpanding || !value.trim()}
          variant="secondary"
          className="flex-1 sm:flex-none h-12 px-6 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black border-yellow-900/40 shadow-lg shadow-yellow-950/50"
          data-testid="button-expand"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          {isExpanding ? "Expanding..." : "Expand"}
        </Button>
      </div>
    </div>
  );
}
