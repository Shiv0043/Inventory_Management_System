import { cn } from "./ui/utils";

export type StatusType = "draft" | "waiting" | "ready" | "done" | "canceled";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<
  StatusType,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-gray-100 text-gray-700 border-gray-200",
  },
  waiting: {
    label: "Waiting",
    className: "bg-amber-100 text-amber-700 border-amber-200",
  },
  ready: {
    label: "Ready",
    className: "bg-blue-100 text-blue-700 border-blue-200",
  },
  done: {
    label: "Done",
    className: "bg-green-100 text-green-700 border-green-200",
  },
  canceled: {
    label: "Canceled",
    className: "bg-red-100 text-red-700 border-red-200",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
