import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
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

interface ProductLine {
  id: string;
  product: string;
  sku: string;
  expectedQty: number;
  receivedQty: number;
  unit: string;
}

export function ReceiptsPage() {
  const [status, setStatus] = useState<StatusType>("draft");
  const [supplier, setSupplier] = useState("");
  const [warehouse, setWarehouse] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [poReference, setPoReference] = useState("");
  const [productLines, setProductLines] = useState<ProductLine[]>([
    {
      id: "1",
      product: "",
      sku: "",
      expectedQty: 0,
      receivedQty: 0,
      unit: "pcs",
    },
  ]);

  const addProductLine = () => {
    setProductLines([
      ...productLines,
      {
        id: Date.now().toString(),
        product: "",
        sku: "",
        expectedQty: 0,
        receivedQty: 0,
        unit: "pcs",
      },
    ]);
  };

  const removeProductLine = (id: string) => {
    setProductLines(productLines.filter((line) => line.id !== id));
  };

  const updateProductLine = (id: string, field: keyof ProductLine, value: any) => {
    setProductLines(
      productLines.map((line) =>
        line.id === id ? { ...line, [field]: value } : line
      )
    );
  };

  const handleSaveDraft = () => {
    toast.success("Receipt saved as draft");
    setStatus("draft");
  };

  const handleValidateReceipt = () => {
    toast.success("Receipt validated! Stock has been increased.", {
      description: "All items have been added to inventory.",
    });
    setStatus("done");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold">Receipt (Incoming Goods)</h1>
          <p className="text-muted-foreground mt-1">
            Record incoming inventory from suppliers
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Receipt Form */}
      <Card>
        <CardHeader>
          <CardTitle>Receipt Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Header Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="supplier">Supplier</Label>
              <Input
                id="supplier"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                placeholder="Enter supplier name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="warehouse">Destination Warehouse</Label>
              <Select value={warehouse} onValueChange={setWarehouse}>
                <SelectTrigger id="warehouse">
                  <SelectValue placeholder="Select warehouse" />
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
              <Label htmlFor="date">Receipt Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="po">PO Reference</Label>
              <Input
                id="po"
                value={poReference}
                onChange={(e) => setPoReference(e.target.value)}
                placeholder="PO-2024-0001"
              />
            </div>
          </div>

          {/* Product Lines */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <Label>Product Lines</Label>
              <Button onClick={addProductLine} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Line
              </Button>
            </div>
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Expected Qty</TableHead>
                    <TableHead>Received Qty</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productLines.map((line) => (
                    <TableRow key={line.id}>
                      <TableCell>
                        <Select
                          value={line.product}
                          onValueChange={(value) =>
                            updateProductLine(line.id, "product", value)
                          }
                        >
                          <SelectTrigger>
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
                            <SelectItem value="Paint Spray Gun Model X">
                              Paint Spray Gun Model X
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          value={line.sku}
                          onChange={(e) =>
                            updateProductLine(line.id, "sku", e.target.value)
                          }
                          placeholder="SKU-001"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={line.expectedQty}
                          onChange={(e) =>
                            updateProductLine(
                              line.id,
                              "expectedQty",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={line.receivedQty}
                          onChange={(e) =>
                            updateProductLine(
                              line.id,
                              "receivedQty",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <Select
                          value={line.unit}
                          onValueChange={(value) =>
                            updateProductLine(line.id, "unit", value)
                          }
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pcs">pcs</SelectItem>
                            <SelectItem value="meters">m</SelectItem>
                            <SelectItem value="kg">kg</SelectItem>
                            <SelectItem value="liters">L</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeProductLine(line.id)}
                          disabled={productLines.length === 1}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save as Draft
            </Button>
            <Button onClick={handleValidateReceipt}>Validate Receipt</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
