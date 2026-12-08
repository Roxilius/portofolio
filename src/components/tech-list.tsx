import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Monospace outline badges for a list of technologies. */
export function TechList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>
          <Badge
            variant="outline"
            className="h-6 rounded-sm px-2 font-mono text-[0.7rem] font-normal text-muted-foreground"
          >
            {t}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
