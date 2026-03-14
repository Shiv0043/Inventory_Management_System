import { useState } from "react";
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
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { toast } from "sonner";
import { Badge } from "../components/ui/badge";
import { AlertCircle } from "lucide-react";

export function AdjustmentsPage() {
  const [product, setProduct] = useState("");
  const [location, setLocation] = useState("");
  const [recordedQty, setRecordedQty] = useState(120); // Mock system value
  const [actualQty, setActualQty] = useState("");
  const [reason, setReason] = useState("");

  const difference = actualQty ? parseInt(actualQty) - recordedQty : 0;

  const handleApplyAdjustment = () => {
    toast.success("Stock adjustment applied", {
      description: `Stock updated: ${difference > 0 ? "+" : ""}${difference} units`,
    });
    // Reset form
    setProduct("");
    setLocation("");
    setActualQty("");
    setReason("");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold">Stock Adjustment</h1>
        <p className="text-muted-foreground mt-1">
          Adjust inventory levels to match physical counts
        </p>
      </div>

      {/* Adjustment Form */}
      <Card>
        <CardHeader>
          <CardTitle>New Adjustment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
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
                  <SelectItem value="Paint Spray Gun Model X">
                    Paint Spray Gun Model X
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
              <Label htmlFor="location">Location</Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger id="location">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">Main Warehouse</SelectItem>
                  <SelectItem value="east">East Warehouse</SelectItem>
                  <SelectItem value="west">West Warehouse</SelectItem>
                  <SelectItem value="south">South Warehouse</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Quantity Section */}
          {product && location && (
            <div className="border rounded-lg p-6 space-y-4 bg-muted/30">
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="recorded">Recorded Quantity</Label>
                  <div className="relative">
                    <Input
                      id="recorded"
                      value={recordedQty}
                      disabled
                      className="bg-gray-100"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                      System
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="actual">Actual Quantity</Label>
                  <Input
                    id="actual"
                    type="number"
                    value={actualQty}
                    onChange={(e) => setActualQty(e.target.value)}
                    placeholder="Enter counted quantity"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Difference</Label>
                  <div
                    className={`h-10 rounded-md border px-3 flex items-center justify-center font-medium ${
                      difference > 0
                        ? "bg-green-50 text-green-700 border-green-200"
                        : difference < 0
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-gray-50 text-gray-500"
                    }`}
                  >
                    {difference > 0 && "+"}
                    {difference || "—"}
                  </div>
                </div>
              </div>

              {difference !== 0 && actualQty && (
                <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-amber-900">
                      Stock Discrepancy Detected
                    </p>
                    <p className="text-xs text-amber-700 mt-0.5">
                      The actual count differs from the system records by{" "}
                      <strong>
                        {Math.abs(difference)} unit{Math.abs(difference) !== 1 ? "s" : ""}
                      </strong>
                      . Please provide a reason for this adjustment.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Reason Section */}
          {actualQty && difference !== 0 && (
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Adjustment</Label>
              <Select value={reason} onValueChange={setReason}>
                <SelectTrigger id="reason">
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="damaged">Damaged Goods</SelectItem>
                  <SelectItem value="loss">Loss / Theft</SelectItem>
                  <SelectItem value="count-error">Count Error</SelectItem>
                  <SelectItem value="expired">Expired Products</SelectItem>
                  <SelectItem value="found">Found Items</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end">
            <Button
              onClick={handleApplyAdjustment}
              disabled={!product || !location || !actualQty || !reason}
            >
              Apply Adjustment
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Information Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900">About Stock Adjustments</h3>
              <p className="text-sm text-blue-700 mt-1">
                Stock adjustments should be used to correct discrepancies between physical
                inventory counts and system records. All adjustments are logged and can be
                reviewed in the History section. Common reasons include damaged goods,
                counting errors, or expired products.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
