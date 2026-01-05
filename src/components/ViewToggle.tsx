import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

type ViewMode = "list" | "grid";

interface ViewToggleProps {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
      <Button
        variant={view === "list" ? "default" : "ghost"}
        size="sm"
        className="h-8 px-3"
        onClick={() => onViewChange("list")}
      >
        <List className="h-4 w-4 mr-2" />
        List
      </Button>
      <Button
        variant={view === "grid" ? "default" : "ghost"}
        size="sm"
        className="h-8 px-3"
        onClick={() => onViewChange("grid")}
      >
        <LayoutGrid className="h-4 w-4 mr-2" />
        Grid
      </Button>
    </div>
  );
}
