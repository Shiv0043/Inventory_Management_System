import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";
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
  qtyToDeliver: number;
  qtyPicked: number;
  unit: string;
}

export function DeliveryPage() {
  const [status, setStatus] = useState<StatusType>("waiting");
  const [currentStep, setCurrentStep] = useState<"pick" | "pack" | "validate">("pick");
  const [customer, setCustomer] = useState("");
  const [warehouse, setWarehouse] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split("T")[0]);
  const [productLines, setProductLines] = useState<ProductLine[]>([
    {
      id: "1",
      product: "",
      qtyToDeliver: 0,
      qtyPicked: 0,
      unit: "pcs",
    },
  ]);

  const addProductLine = () => {
    setProductLines([
      ...productLines,
      {
        id: Date.now().toString(),
        product: "",
        qtyToDeliver: 0,
        qtyPicked: 0,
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

  const handleNextStep = () => {
    if (currentStep === "pick") {
      setCurrentStep("pack");
      setStatus("ready");
    } else if (currentStep === "pack") {
      setCurrentStep("validate");
    }
  };

  const handleValidateDelivery = () => {
    toast.success("Delivery validated! Stock has been decreased.", {
      description: "All items have been removed from inventory.",
    });
    setStatus("done");
  };

  const steps = [
    { key: "pick", label: "Pick" },
    { key: "pack", label: "Pack" },
    { key: "validate", label: "Validate" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold">Delivery Order (Outgoing Goods)</h1>
          <p className="text-muted-foreground mt-1">
            Process outgoing inventory to customers
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2">
        {steps.map((step, index) => {
          const isActive = step.key === currentStep;
          const isCompleted = steps.findIndex((s) => s.key === currentStep) > index;

          return (
            <div key={step.key} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isCompleted
                      ? "bg-primary border-primary text-primary-foreground"
                      : isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <span
                  className={`text-sm mt-2 ${
                    isActive ? "font-medium text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-24 h-0.5 mx-4 ${
                    isCompleted ? "bg-primary" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Delivery Form */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Header Information */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customer">Customer</Label>
              <Input
                id="customer"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="Enter customer name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="warehouse">Source Warehouse</Label>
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
              <Label htmlFor="deliveryDate">Delivery Date</Label>
              <Input
                id="deliveryDate"
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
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
                    <TableHead>Qty to Deliver</TableHead>
                    <TableHead>Qty Picked</TableHead>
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
                            <SelectItem value="Hydraulic Jack 2-Ton">
                              Hydraulic Jack 2-Ton
                            </SelectItem>
                            <SelectItem value="LED Work Light 50W">
                              LED Work Light 50W
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={line.qtyToDeliver}
                          onChange={(e) =>
                            updateProductLine(
                              line.id,
                              "qtyToDeliver",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={line.qtyPicked}
                          onChange={(e) =>
                            updateProductLine(
                              line.id,
                              "qtyPicked",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="w-24"
                          disabled={currentStep !== "pick"}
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
            {currentStep !== "validate" && (
              <Button onClick={handleNextStep}>
                {currentStep === "pick" ? "Continue to Pack" : "Continue to Validate"}
              </Button>
            )}
            {currentStep === "validate" && (
              <Button onClick={handleValidateDelivery}>Validate Delivery</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
