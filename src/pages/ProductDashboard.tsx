import { useState, useMemo } from "react";
import { Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { ViewToggle } from "@/components/ViewToggle";
import { ProductTable } from "@/components/ProductTable";
import { ProductGrid } from "@/components/ProductCard";
import { Pagination } from "@/components/Pagination";
import { ProductForm } from "@/components/ProductForm";
import { useDebounce } from "@/hooks/useDebounce";
import { initialProducts, Product } from "@/data/initialProducts";

type ViewMode = "list" | "grid";

export default function ProductDashboard() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState<ViewMode>("list");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Filter products based on debounced search term
  const filteredProducts = useMemo(() => {
    if (!debouncedSearchTerm.trim()) return products;
    
    const searchLower = debouncedSearchTerm.toLowerCase();
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchLower)
    );
  }, [products, debouncedSearchTerm]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  // Reset to first page when search changes
  useMemo(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (productData: Omit<Product, "id"> & { id?: string }) => {
    if (productData.id) {
      // Editing existing product
      setProducts((prev) =>
        prev.map((p) => (p.id === productData.id ? { ...p, ...productData } as Product : p))
      );
    } else {
      // Adding new product
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setEditingProduct(null);
  };

  const handleItemsPerPageChange = (count: number) => {
    setItemsPerPage(count);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                Product Manager
              </h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                Manage your product inventory
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          
          <div className="flex items-center gap-3 flex-wrap">
            <ViewToggle view={view} onViewChange={setView} />
            <Button onClick={handleAddNew} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex items-center gap-4 mb-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Total Products:</span>
            <span className="font-semibold">{products.length}</span>
          </div>
          {debouncedSearchTerm && (
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Search Results:</span>
              <span className="font-semibold">{filteredProducts.length}</span>
            </div>
          )}
        </div>

        {/* Product List/Grid */}
        {view === "list" ? (
          <ProductTable products={paginatedProducts} onEdit={handleEdit} />
        ) : (
          <ProductGrid products={paginatedProducts} onEdit={handleEdit} />
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          totalItems={filteredProducts.length}
        />
      </main>

      {/* Product Form Modal */}
      <ProductForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleFormSubmit}
        editingProduct={editingProduct}
      />
    </div>
  );
}
