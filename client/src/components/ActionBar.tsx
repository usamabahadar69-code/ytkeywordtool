import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

interface ActionBarProps {
  onCopyAll: () => void;
  disabled?: boolean;
  keywordCount: number;
}

export default function ActionBar({
  onCopyAll,
  disabled = false,
  keywordCount,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <Button
        onClick={onCopyAll}
        disabled={disabled}
        variant="secondary"
        className="h-10 bg-red-950/40 text-yellow-400 border-red-900/40"
        data-testid="button-copy-all"
      >
        <Copy className="h-4 w-4 mr-2" />
        Copy All Tags
      </Button>
      {keywordCount > 0 && (
        <span className="text-sm text-yellow-500/80 ml-auto" data-testid="text-keyword-count">
          {keywordCount} keyword{keywordCount !== 1 ? 's' : ''} found
        </span>
      )}
    </div>
  );
}
