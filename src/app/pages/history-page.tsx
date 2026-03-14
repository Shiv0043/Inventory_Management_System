import { useState } from "react";
import { Download, Filter } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";

interface StockMove {
  id: string;
  date: string;
  reference: string;
  product: string;
  from: string;
  to: string;
  qtyChange: number;
  operationType: string;
}

const mockStockMoves: StockMove[] = [
  {
    id: "1",
    date: "2026-03-14 10:30",
    reference: "REC-001",
    product: "Industrial Bolt M12",
    from: "Supplier ABC",
    to: "Main Warehouse",
    qtyChange: 500,
    operationType: "Receipt",
  },
  {
    id: "2",
    date: "2026-03-14 11:15",
    reference: "DEL-002",
    product: "Hydraulic Jack 2-Ton",
    from: "Main Warehouse",
    to: "Customer XYZ",
    qtyChange: -10,
    operationType: "Delivery",
  },
  {
    id: "3",
    date: "2026-03-14 14:20",
    reference: "TRF-003",
    product: "LED Work Light 50W",
    from: "Main Warehouse",
    to: "East Warehouse",
    qtyChange: 30,
    operationType: "Transfer Out",
  },
  {
    id: "4",
    date: "2026-03-14 14:20",
    reference: "TRF-003",
    product: "LED Work Light 50W",
    from: "Main Warehouse",
    to: "East Warehouse",
    qtyChange: 30,
    operationType: "Transfer In",
  },
  {
    id: "5",
    date: "2026-03-13 16:45",
    reference: "ADJ-001",
    product: "Safety Helmet Type A",
    from: "System",
    to: "Main Warehouse",
    qtyChange: -5,
    operationType: "Adjustment",
  },
  {
    id: "6",
    date: "2026-03-13 09:00",
    reference: "REC-004",
    product: "Steel Wire Cable 10mm",
    from: "Supplier DEF",
    to: "West Warehouse",
    qtyChange: 200,
    operationType: "Receipt",
  },
  {
    id: "7",
    date: "2026-03-12 15:30",
    reference: "DEL-005",
    product: "Paint Spray Gun Model X",
    from: "East Warehouse",
    to: "Customer ABC",
    qtyChange: -3,
    operationType: "Delivery",
  },
  {
    id: "8",
    date: "2026-03-12 11:20",
    reference: "ADJ-002",
    product: "Industrial Bolt M12",
    from: "System",
    to: "Main Warehouse",
    qtyChange: 15,
    operationType: "Adjustment",
  },
];

export function HistoryPage() {
  const [moves] = useState<StockMove[]>(mockStockMoves);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [productFilter, setProductFilter] = useState("all");
  const [warehouseFilter, setWarehouseFilter] = useState("all");
  const [operationFilter, setOperationFilter] = useState("all");

  const filteredMoves = moves.filter((move) => {
    const matchesProduct =
      productFilter === "all" || move.product === productFilter;
    const matchesWarehouse =
      warehouseFilter === "all" ||
      move.from.includes(warehouseFilter) ||
      move.to.includes(warehouseFilter);
    const matchesOperation =
      operationFilter === "all" || move.operationType === operationFilter;

    return matchesProduct && matchesWarehouse && matchesOperation;
  });

  const handleExport = () => {
    toast.success("Export started", {
      description: "Your stock history is being exported to CSV...",
    });
  };

  const products = Array.from(new Set(moves.map((m) => m.product)));
  const warehouses = ["Main Warehouse", "East Warehouse", "West Warehouse", "South Warehouse"];
  const operations = Array.from(new Set(moves.map((m) => m.operationType)));

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold">Stock Movement History</h1>
          <p className="text-muted-foreground mt-1">
            Complete ledger of all inventory movements
          </p>
        </div>
        <Button onClick={handleExport} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateFrom">Date From</Label>
              <Input
                id="dateFrom"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dateTo">Date To</Label>
              <Input
                id="dateTo"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product">Product</Label>
              <Select value={productFilter} onValueChange={setProductFilter}>
                <SelectTrigger id="product">
                  <SelectValue placeholder="All Products" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  {products.map((product) => (
                    <SelectItem key={product} value={product}>
                      {product}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="warehouse">Warehouse</Label>
              <Select value={warehouseFilter} onValueChange={setWarehouseFilter}>
                <SelectTrigger id="warehouse">
                  <SelectValue placeholder="All Warehouses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Warehouses</SelectItem>
                  {warehouses.map((warehouse) => (
                    <SelectItem key={warehouse} value={warehouse}>
                      {warehouse}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="operation">Operation Type</Label>
              <Select value={operationFilter} onValueChange={setOperationFilter}>
                <SelectTrigger id="operation">
                  <SelectValue placeholder="All Operations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Operations</SelectItem>
                  {operations.map((operation) => (
                    <SelectItem key={operation} value={operation}>
                      {operation}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stock Movement Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Qty Change</TableHead>
                <TableHead>Operation Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMoves.map((move) => (
                <TableRow key={move.id} className="hover:bg-muted/50">
                  <TableCell className="text-sm">{move.date}</TableCell>
                  <TableCell className="font-medium">{move.reference}</TableCell>
                  <TableCell>{move.product}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {move.from}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {move.to}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`font-medium ${
                        move.qtyChange > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {move.qtyChange > 0 ? "+" : ""}
                      {move.qtyChange}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{move.operationType}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Movements</div>
            <div className="text-2xl font-bold mt-1">{filteredMoves.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Receipts</div>
            <div className="text-2xl font-bold mt-1 text-green-600">
              +{filteredMoves.filter((m) => m.qtyChange > 0).reduce((sum, m) => sum + m.qtyChange, 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Outgoing</div>
            <div className="text-2xl font-bold mt-1 text-red-600">
              {filteredMoves.filter((m) => m.qtyChange < 0).reduce((sum, m) => sum + m.qtyChange, 0)}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
