import { useState } from "react";
import { Package, AlertCircle, ClipboardList, Truck, ArrowLeftRight } from "lucide-react";
import { KPICard } from "../components/kpi-card";
import { StatusBadge, StatusType } from "../components/status-badge";
import { StockAlert } from "../components/stock-alert";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

const recentOperations = [
  {
    id: "REC-001",
    type: "Receipt",
    reference: "PO-2024-0345",
    warehouse: "Main Warehouse",
    date: "2026-03-14",
    status: "done" as StatusType,
  },
  {
    id: "DEL-002",
    type: "Delivery",
    reference: "SO-2024-0891",
    warehouse: "East Warehouse",
    date: "2026-03-14",
    status: "ready" as StatusType,
  },
  {
    id: "TRF-003",
    type: "Internal Transfer",
    reference: "TRF-2024-0156",
    warehouse: "Main → East",
    date: "2026-03-13",
    status: "waiting" as StatusType,
  },
  {
    id: "REC-004",
    type: "Receipt",
    reference: "PO-2024-0346",
    warehouse: "West Warehouse",
    date: "2026-03-13",
    status: "draft" as StatusType,
  },
  {
    id: "ADJ-005",
    type: "Adjustment",
    reference: "ADJ-2024-0089",
    warehouse: "Main Warehouse",
    date: "2026-03-12",
    status: "canceled" as StatusType,
  },
];

const stockAlerts = [
  {
    productName: "Industrial Bolt M12",
    message: "Out of stock - 0 units available",
    level: "critical" as const,
  },
  {
    productName: "Safety Helmet Type A",
    message: "Out of stock - 0 units available",
    level: "critical" as const,
  },
  {
    productName: "Steel Wire Cable 10mm",
    message: "Low stock - 12 units remaining (reorder point: 50)",
    level: "warning" as const,
  },
  {
    productName: "Paint Spray Gun Model X",
    message: "Low stock - 8 units remaining (reorder point: 20)",
    level: "warning" as const,
  },
];

const stockByLocation = [
  { location: "Main Warehouse", stock: 4580, capacity: 6000 },
  { location: "East Warehouse", stock: 2340, capacity: 4000 },
  { location: "West Warehouse", stock: 1890, capacity: 3500 },
  { location: "South Warehouse", stock: 990, capacity: 2000 },
];

export function DashboardPage() {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOperations = recentOperations.filter((op) => {
    const matchesType = typeFilter === "all" || op.type === typeFilter;
    const matchesStatus = statusFilter === "all" || op.status === statusFilter;
    return matchesType && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your inventory operations
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Products"
          value="1,247"
          subtitle="Active SKUs"
          icon={Package}
        />
        <KPICard
          title="Low Stock / Out of Stock"
          value="24"
          subtitle="2 critical, 22 low"
          icon={AlertCircle}
        />
        <KPICard
          title="Pending Receipts"
          value="8"
          subtitle="Awaiting confirmation"
          icon={ClipboardList}
        />
        <KPICard
          title="Pending Deliveries"
          value="15"
          subtitle="Ready to ship"
          icon={Truck}
        />
        <KPICard
          title="Transfers Scheduled"
          value="6"
          subtitle="Inter-warehouse"
          icon={ArrowLeftRight}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Operations */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Operations</CardTitle>
              <div className="flex gap-2 mt-4">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Receipt">Receipt</SelectItem>
                    <SelectItem value="Delivery">Delivery</SelectItem>
                    <SelectItem value="Internal Transfer">Transfer</SelectItem>
                    <SelectItem value="Adjustment">Adjustment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="waiting">Waiting</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                    <SelectItem value="canceled">Canceled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reference</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Warehouse</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOperations.map((operation) => (
                    <TableRow key={operation.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-medium">{operation.reference}</TableCell>
                      <TableCell>{operation.type}</TableCell>
                      <TableCell>{operation.warehouse}</TableCell>
                      <TableCell>{operation.date}</TableCell>
                      <TableCell>
                        <StatusBadge status={operation.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* Stock Alerts & Location */}
        <div className="space-y-6">
          {/* Stock Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Stock Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stockAlerts.map((alert, index) => (
                <StockAlert
                  key={index}
                  productName={alert.productName}
                  message={alert.message}
                  level={alert.level}
                />
              ))}
            </CardContent>
          </Card>

          {/* Stock by Location */}
          <Card>
            <CardHeader>
              <CardTitle>Stock by Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {stockByLocation.map((location) => {
                const percentage = (location.stock / location.capacity) * 100;
                return (
                  <div key={location.location}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{location.location}</span>
                      <span className="text-muted-foreground">
                        {location.stock} / {location.capacity}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
