import { AlertCircle, AlertTriangle } from "lucide-react";
import { cn } from "./ui/utils";

export type AlertLevel = "critical" | "warning";

interface StockAlertProps {
  productName: string;
  message: string;
  level: AlertLevel;
}

export function StockAlert({ productName, message, level }: StockAlertProps) {
  const isWarning = level === "warning";
  const Icon = isWarning ? AlertTriangle : AlertCircle;
  
  return (
    <div
      className={cn(
        "flex items-start gap-3 p-3 rounded-lg border",
        isWarning
          ? "bg-amber-50 border-amber-200"
          : "bg-red-50 border-red-200"
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 mt-0.5 flex-shrink-0",
          isWarning ? "text-amber-600" : "text-red-600"
        )}
      />
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm font-medium",
          isWarning ? "text-amber-900" : "text-red-900"
        )}>
          {productName}
        </p>
        <p className={cn(
          "text-xs mt-0.5",
          isWarning ? "text-amber-700" : "text-red-700"
        )}>
          {message}
        </p>
      </div>
    </div>
  );
}
