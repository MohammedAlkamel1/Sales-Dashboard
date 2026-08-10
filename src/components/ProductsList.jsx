import { Package, AlertTriangle, TrendingUp, MoreHorizontal, Plus } from 'lucide-react';

const statusStyles = {
  'in-stock': {
    bg: 'bg-success/10',
    text: 'text-success',
    icon: Package,
    label: 'In Stock',
  },
  'low-stock': {
    bg: 'bg-warning/10',
    text: 'text-warning',
    icon: AlertTriangle,
    label: 'Low Stock',
  },
  'out-of-stock': {
    bg: 'bg-danger/10',
    text: 'text-danger',
    icon: AlertTriangle,
    label: 'Out of Stock',
  },
};

const categoryColors = {
  Electronics: 'bg-secondary/10 text-secondary',
  Fashion: 'bg-primary/10 text-primary',
  Sports: 'bg-accent/10 text-accent',
  Home: 'bg-purple-500/10 text-purple-600',
  Books: 'bg-rose-500/10 text-rose-600',
};

export function ProductsList({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => {
        const status = statusStyles[product.status];
        const StatusIcon = status.icon;
        const categoryColor = categoryColors[product.category] || 'bg-muted text-muted-foreground';

        return (
          <div
            key={product.id}
            className="group bg-card rounded-xl border border-border p-4 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">{product.name}</h4>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColor}`}>
                    {product.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{product.id}</p>
              </div>
              <button
                className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-muted transition-all"
                aria-label="More options"
              >
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</p>
              </div>
              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ${status.bg} ${status.text}`}>
                <StatusIcon className="w-4 h-4" />
                <span className="text-xs font-medium">{status.label}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Stock</p>
                  <p className={`text-sm font-medium ${product.stock === 0 ? 'text-danger' : product.stock < 20 ? 'text-warning' : 'text-foreground'}`}>
                    {product.stock} units
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Sold</p>
                  <p className="text-sm font-medium text-foreground">{product.sold} units</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-xs text-muted-foreground">Revenue</span>
                </div>
                <p className="text-sm font-semibold text-success">
                  ${product.revenue.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    product.stock === 0
                      ? 'bg-danger'
                      : product.stock < 20
                        ? 'bg-warning'
                        : 'bg-success'
                  }`}
                  style={{
                    width: `${Math.min(100, (product.stock / 100) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}

      <div className="flex flex-col items-center justify-center min-h-[200px] bg-muted/30 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/50 transition-all duration-300 cursor-pointer group">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <Plus className="w-6 h-6 text-primary" />
        </div>
        <p className="mt-3 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
          Add New Product
        </p>
      </div>
    </div>
  );
}
