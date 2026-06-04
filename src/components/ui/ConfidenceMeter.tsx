import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface ConfidenceMeterProps {
  value: number;
  className?: string;
}

export function ConfidenceMeter({ value, className }: ConfidenceMeterProps) {
  const getColorClass = (val: number) => {
    if (val < 50) return "bg-destructive";
    if (val < 75) return "bg-warning";
    return "bg-secondary";
  };

  return (
    <div className={cn("w-full space-y-1", className)}>
      <div className="flex justify-between text-[10px] font-medium text-muted-foreground uppercase">
        <span>AI Confidence</span>
        <span>{value}%</span>
      </div>
      <Progress 
        value={value} 
        className="h-1.5"
        style={{ '--progress-foreground': 'var(--foreground)' } as any}
      />
      <style jsx global>{`
        .confidence-progress > div {
          background-color: ${value < 50 ? '#DC2626' : value < 75 ? '#D97706' : '#0D9488'};
        }
      `}</style>
    </div>
  );
}