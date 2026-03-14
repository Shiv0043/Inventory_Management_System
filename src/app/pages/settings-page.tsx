import { useState } from "react";
import { Plus, Edit, Trash2, Building2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

interface Warehouse {
  id: string;
  name: string;
  code: string;
  address: string;
  status: "active" | "inactive";
}

const mockWarehouses: Warehouse[] = [
  {
    id: "1",
    name: "Main Warehouse",
    code: "WH-001",
    address: "123 Industrial Blvd, Manufacturing District",
    status: "active",
  },
  {
    id: "2",
    name: "East Warehouse",
    code: "WH-002",
    address: "456 East Commerce St, Industrial Park",
    status: "active",
  },
  {
    id: "3",
    name: "West Warehouse",
    code: "WH-003",
    address: "789 West Distribution Ave, Logistics Hub",
    status: "active",
  },
  {
    id: "4",
    name: "South Warehouse",
    code: "WH-004",
    address: "321 South Storage Rd, Warehouse District",
    status: "inactive",
  },
];

export function SettingsPage() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>(mockWarehouses);
  const [showWarehouseDialog, setShowWarehouseDialog] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    address: "",
    status: "active" as "active" | "inactive",
  });

  const handleAddWarehouse = () => {
    setEditingWarehouse(null);
    setFormData({
      name: "",
      code: "",
      address: "",
      status: "active",
    });
    setShowWarehouseDialog(true);
  };

  const handleEditWarehouse = (warehouse: Warehouse) => {
    setEditingWarehouse(warehouse);
    setFormData({
      name: warehouse.name,
      code: warehouse.code,
      address: warehouse.address,
      status: warehouse.status,
    });
    setShowWarehouseDialog(true);
  };

  const handleSaveWarehouse = () => {
    if (editingWarehouse) {
      setWarehouses(
        warehouses.map((w) =>
          w.id === editingWarehouse.id
            ? { ...editingWarehouse, ...formData }
            : w
        )
      );
      toast.success("Warehouse updated successfully");
    } else {
      const newWarehouse: Warehouse = {
        id: Date.now().toString(),
        ...formData,
      };
      setWarehouses([...warehouses, newWarehouse]);
      toast.success("Warehouse added successfully");
    }
    setShowWarehouseDialog(false);
  };

  const handleDeleteWarehouse = (id: string) => {
    setWarehouses(warehouses.filter((w) => w.id !== id));
    toast.success("Warehouse deleted");
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage warehouses and system configuration
        </p>
      </div>

      {/* Warehouse Management */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Warehouse Management</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Configure your warehouse locations
            </p>
          </div>
          <Button onClick={handleAddWarehouse}>
            <Plus className="h-4 w-4 mr-2" />
            Add Warehouse
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {warehouses.map((warehouse) => (
                <TableRow key={warehouse.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{warehouse.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {warehouse.code}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {warehouse.address}
                  </TableCell>
                  <TableCell>
                    {warehouse.status === "active" ? (
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Inactive</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleEditWarehouse(warehouse)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleDeleteWarehouse(warehouse.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* System Information */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm text-muted-foreground">Version</Label>
              <p className="font-medium">CoreInventory v1.0.0</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">
                Last Updated
              </Label>
              <p className="font-medium">March 14, 2026</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">
                Total Warehouses
              </Label>
              <p className="font-medium">{warehouses.length}</p>
            </div>
            <div>
              <Label className="text-sm text-muted-foreground">
                Active Warehouses
              </Label>
              <p className="font-medium">
                {warehouses.filter((w) => w.status === "active").length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Warehouse Form Dialog */}
      <Dialog open={showWarehouseDialog} onOpenChange={setShowWarehouseDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingWarehouse ? "Edit Warehouse" : "Add Warehouse"}
            </DialogTitle>
            <DialogDescription>
              {editingWarehouse
                ? "Update warehouse information"
                : "Add a new warehouse location"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Warehouse Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Main Warehouse"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Warehouse Code</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  placeholder="WH-001"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="123 Industrial Blvd, Manufacturing District"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "active" | "inactive") =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setShowWarehouseDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveWarehouse}>
              {editingWarehouse ? "Update" : "Add"} Warehouse
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
