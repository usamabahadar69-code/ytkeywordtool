import { Card } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

export default function HelpTip() {
  return (
    <Card className="bg-muted/50 border-border/50 rounded-lg">
      <div className="p-3 flex items-start gap-3">
        <Lightbulb className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
        <p className="text-xs text-muted-foreground">
          <strong className="font-semibold text-foreground">Pro Tip:</strong> Try general keywords like "how to", "make money", or "music" — then click Expand to discover long-tail phrases perfect for YouTube SEO.
        </p>
      </div>
    </Card>
  );
}
