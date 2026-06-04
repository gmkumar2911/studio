import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { RequestStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: RequestStatus;
  className?: string;
}

const statusConfig: Record<RequestStatus, { label: string; className: string }> = {
  DRAFT: { label: 'Draft', className: 'bg-slate-100 text-slate-700 border-slate-200' },
  IN_REVIEW: { label: 'In Review', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  PENDING_CUSTOMER: { label: 'Pending Customer', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  RESOLVED: { label: 'Resolved', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  CLOSED: { label: 'Closed', className: 'bg-zinc-100 text-zinc-500 border-zinc-200' },
  ESCALATED: { label: 'Escalated', className: 'bg-red-100 text-red-700 border-red-200' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant="outline" className={cn("px-2.5 py-0.5 font-medium", config.className, className)}>
      {config.label}
    </Badge>
  );
}