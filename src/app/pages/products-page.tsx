import { useState } from "react";
import { Plus, Search, Edit, Eye, Filter } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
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
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Badge } from "../components/ui/badge";

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  onHand: number;
  location: string;
  reorderPoint: number;
}

const mockProducts: Product[] = [
  {
    id: "1",
    sku: "SKU-001",
    name: "Industrial Bolt M12",
    category: "Hardware",
    unit: "pcs",
    onHand: 0,
    location: "Main Warehouse - A1",
    reorderPoint: 100,
  },
  {
    id: "2",
    sku: "SKU-002",
    name: "Safety Helmet Type A",
    category: "Safety Equipment",
    unit: "pcs",
    onHand: 0,
    location: "Main Warehouse - B3",
    reorderPoint: 50,
  },
  {
    id: "3",
    sku: "SKU-003",
    name: "Steel Wire Cable 10mm",
    category: "Materials",
    unit: "meters",
    onHand: 12,
    location: "East Warehouse - C2",
    reorderPoint: 50,
  },
  {
    id: "4",
    sku: "SKU-004",
    name: "Paint Spray Gun Model X",
    category: "Tools",
    unit: "pcs",
    onHand: 8,
    location: "West Warehouse - D1",
    reorderPoint: 20,
  },
  {
    id: "5",
    sku: "SKU-005",
    name: "Hydraulic Jack 2-Ton",
    category: "Tools",
    unit: "pcs",
    onHand: 45,
    location: "Main Warehouse - E5",
    reorderPoint: 15,
  },
  {
    id: "6",
    sku: "SKU-006",
    name: "LED Work Light 50W",
    category: "Lighting",
    unit: "pcs",
    onHand: 120,
    location: "South Warehouse - F2",
    reorderPoint: 30,
  },
];

export function ProductsPage() {
  const [products] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showProductDialog, setShowProductDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    unit: "pcs",
    initialStock: "",
  });

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      sku: "",
      category: "",
      unit: "pcs",
      initialStock: "",
    });
    setShowProductDialog(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      sku: product.sku,
      category: product.category,
      unit: product.unit,
      initialStock: product.onHand.toString(),
    });
    setShowProductDialog(true);
  };

  const handleSaveProduct = () => {
    // In a real app, this would save to the backend
    setShowProductDialog(false);
  };

  const getStockStatus = (product: Product) => {
    if (product.onHand === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    } else if (product.onHand < product.reorderPoint) {
      return <Badge className="bg-amber-500">Low Stock</Badge>;
    } else {
      return <Badge variant="secondary">In Stock</Badge>;
    }
  };

  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold">Products</h1>
          <p className="text-muted-foreground mt-1">
            Manage your product inventory
          </p>
        </div>
        <Button onClick={handleAddProduct}>
          <Plus className="h-4 w-4 mr-2" />
          New Product
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or SKU..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[200px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>On Hand</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{product.sku}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.unit}</TableCell>
                <TableCell>{product.onHand}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {product.location}
                </TableCell>
                <TableCell>{getStockStatus(product)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleEditProduct(product)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Product Form Dialog */}
      <Dialog open={showProductDialog} onOpenChange={setShowProductDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "New Product"}
            </DialogTitle>
            <DialogDescription>
              {editingProduct
                ? "Update product information"
                : "Add a new product to your inventory"}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter product name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sku">SKU / Code</Label>
              <Input
                id="sku"
                value={formData.sku}
                onChange={(e) =>
                  setFormData({ ...formData, sku: e.target.value })
                }
                placeholder="SKU-001"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Hardware">Hardware</SelectItem>
                  <SelectItem value="Safety Equipment">
                    Safety Equipment
                  </SelectItem>
                  <SelectItem value="Materials">Materials</SelectItem>
                  <SelectItem value="Tools">Tools</SelectItem>
                  <SelectItem value="Lighting">Lighting</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit">Unit of Measure</Label>
              <Select
                value={formData.unit}
                onValueChange={(value) =>
                  setFormData({ ...formData, unit: value })
                }
              >
                <SelectTrigger id="unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pcs">Pieces</SelectItem>
                  <SelectItem value="meters">Meters</SelectItem>
                  <SelectItem value="kg">Kilograms</SelectItem>
                  <SelectItem value="liters">Liters</SelectItem>
                  <SelectItem value="boxes">Boxes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="initialStock">Initial Stock (Optional)</Label>
              <Input
                id="initialStock"
                type="number"
                value={formData.initialStock}
                onChange={(e) =>
                  setFormData({ ...formData, initialStock: e.target.value })
                }
                placeholder="0"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowProductDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveProduct}>
              {editingProduct ? "Update" : "Create"} Product
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
