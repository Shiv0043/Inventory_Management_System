import { useState } from "react";
import { Plus } from "lucide-react";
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
import { StatusBadge, StatusType } from "../components/status-badge";
import { toast } from "sonner";

interface Transfer {
  id: string;
  reference: string;
  from: string;
  to: string;
  product: string;
  qty: number;
  scheduledDate: string;
  status: StatusType;
}

const mockTransfers: Transfer[] = [
  {
    id: "1",
    reference: "TRF-2024-0156",
    from: "Main Warehouse",
    to: "East Warehouse",
    product: "Industrial Bolt M12",
    qty: 200,
    scheduledDate: "2026-03-15",
    status: "waiting",
  },
  {
    id: "2",
    reference: "TRF-2024-0157",
    from: "West Warehouse",
    to: "South Warehouse",
    product: "Safety Helmet Type A",
    qty: 50,
    scheduledDate: "2026-03-16",
    status: "ready",
  },
  {
    id: "3",
    reference: "TRF-2024-0158",
    from: "East Warehouse",
    to: "Main Warehouse",
    product: "LED Work Light 50W",
    qty: 30,
    scheduledDate: "2026-03-12",
    status: "done",
  },
];

export function TransfersPage() {
  const [transfers] = useState<Transfer[]>(mockTransfers);
  const [showNewTransfer, setShowNewTransfer] = useState(false);
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [scheduledDate, setScheduledDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const handleScheduleTransfer = () => {
    toast.success("Transfer scheduled successfully", {
      description: "The transfer has been added to the schedule.",
    });
    setShowNewTransfer(false);
    // Reset form
    setFromLocation("");
    setToLocation("");
    setProduct("");
    setQuantity("");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold">Internal Transfers</h1>
          <p className="text-muted-foreground mt-1">
            Manage stock transfers between warehouses
          </p>
        </div>
        <Button onClick={() => setShowNewTransfer(!showNewTransfer)}>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Transfer
        </Button>
      </div>

      {/* New Transfer Form */}
      {showNewTransfer && (
        <Card>
          <CardHeader>
            <CardTitle>New Internal Transfer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from">From Location</Label>
                <Select value={fromLocation} onValueChange={setFromLocation}>
                  <SelectTrigger id="from">
                    <SelectValue placeholder="Select source warehouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="east">East Warehouse</SelectItem>
                    <SelectItem value="west">West Warehouse</SelectItem>
                    <SelectItem value="south">South Warehouse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="to">To Location</Label>
                <Select value={toLocation} onValueChange={setToLocation}>
                  <SelectTrigger id="to">
                    <SelectValue placeholder="Select destination warehouse" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="main">Main Warehouse</SelectItem>
                    <SelectItem value="east">East Warehouse</SelectItem>
                    <SelectItem value="west">West Warehouse</SelectItem>
                    <SelectItem value="south">South Warehouse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="product">Product</Label>
                <Select value={product} onValueChange={setProduct}>
                  <SelectTrigger id="product">
                    <SelectValue placeholder="Select product" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Industrial Bolt M12">
                      Industrial Bolt M12
                    </SelectItem>
                    <SelectItem value="Safety Helmet Type A">
                      Safety Helmet Type A
                    </SelectItem>
                    <SelectItem value="Steel Wire Cable 10mm">
                      Steel Wire Cable 10mm
                    </SelectItem>
                    <SelectItem value="Hydraulic Jack 2-Ton">
                      Hydraulic Jack 2-Ton
                    </SelectItem>
                    <SelectItem value="LED Work Light 50W">
                      LED Work Light 50W
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="scheduledDate">Scheduled Date</Label>
                <Input
                  id="scheduledDate"
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowNewTransfer(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleScheduleTransfer}>Schedule Transfer</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transfer Log */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer Log</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Scheduled Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transfers.map((transfer) => (
                <TableRow key={transfer.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium">{transfer.reference}</TableCell>
                  <TableCell>{transfer.from}</TableCell>
                  <TableCell>{transfer.to}</TableCell>
                  <TableCell>{transfer.product}</TableCell>
                  <TableCell>{transfer.qty}</TableCell>
                  <TableCell>{transfer.scheduledDate}</TableCell>
                  <TableCell>
                    <StatusBadge status={transfer.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
