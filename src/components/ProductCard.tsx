import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Product } from "@/data/initialProducts";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
}

export function ProductCard({ product, onEdit }: ProductCardProps) {
  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: "Out of Stock", variant: "destructive" as const };
    if (stock < 20) return { label: "Low Stock", variant: "secondary" as const };
    return { label: "In Stock", variant: "default" as const };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card animate-fade-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">
            {product.name}
          </h3>
          <Badge variant="outline" className="shrink-0">
            {product.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-2xl font-bold text-primary mb-3">
          ${product.price.toFixed(2)}
        </p>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {product.description}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Stock: {product.stock}</span>
          <Badge variant={stockStatus.variant} className="text-xs">
            {stockStatus.label}
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(product)}
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
        >
          <Pencil className="h-4 w-4 mr-2" />
          Edit Product
        </Button>
      </CardFooter>
    </Card>
  );
}

interface ProductGridProps {
  products: Product[];
  onEdit: (product: Product) => void;
}

export function ProductGrid({ products, onEdit }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-12 text-center animate-fade-in">
        <p className="text-muted-foreground">No products found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product, index) => (
        <div key={product.id} style={{ animationDelay: `${index * 50}ms` }}>
          <ProductCard product={product} onEdit={onEdit} />
        </div>
      ))}
    </div>
  );
}
