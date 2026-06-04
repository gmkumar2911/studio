import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Priority } from "@/lib/types";

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  LOW: { label: 'Low', className: 'bg-slate-50 text-slate-600 border-slate-200' },
  NORMAL: { label: 'Normal', className: 'bg-blue-50 text-blue-600 border-blue-200' },
  HIGH: { label: 'High', className: 'bg-orange-50 text-orange-600 border-orange-200' },
  CRITICAL: { label: 'Critical', className: 'bg-red-50 text-red-600 border-red-200' },
};

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  return (
    <Badge variant="outline" className={cn("px-2 py-0 h-5 text-[10px] uppercase font-bold tracking-wider", config.className, className)}>
      {config.label}
    </Badge>
  );
}