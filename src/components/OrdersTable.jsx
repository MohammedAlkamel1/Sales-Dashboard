import { Package, Eye, MoreHorizontal } from 'lucide-react';

const statusStyles = {
  pending: {
    bg: 'bg-warning/10',
    text: 'text-warning',
    label: 'Pending',
  },
  processing: {
    bg: 'bg-secondary/10',
    text: 'text-secondary',
    label: 'Processing',
  },
  shipped: {
    bg: 'bg-primary/10',
    text: 'text-primary',
    label: 'Shipped',
  },
  delivered: {
    bg: 'bg-success/10',
    text: 'text-success',
    label: 'Delivered',
  },
};

export function OrdersTable({ orders }) {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Order ID
            </th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Customer
            </th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
              Product
            </th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Amount
            </th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
              Date
            </th>
            <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {orders.map((order) => {
            const status = statusStyles[order.status];
            return (
              <tr
                key={order.id}
                className="hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 sm:px-6 py-4">
                  <span className="text-sm font-medium text-foreground">{order.id}</span>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-xs font-medium">
                      {order.customer.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{order.customer}</p>
                      <p className="text-xs text-muted-foreground truncate sm:hidden">{order.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-4 hidden sm:table-cell">
                  <p className="text-sm text-foreground truncate max-w-[200px]">{order.product}</p>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <span className="text-sm font-semibold text-foreground">
                    ${order.amount.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
                    {status.label}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4 hidden md:table-cell">
                  <span className="text-sm text-muted-foreground">{order.date}</span>
                </td>
                <td className="px-4 sm:px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      aria-label="View order"
                    >
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      aria-label="More options"
                    >
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function MobileOrderCard({ order }) {
  const status = statusStyles[order.status];

  return (
    <div className="bg-card rounded-xl border border-border p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{order.id}</span>
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
          {status.label}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-sm font-medium">
          {order.customer.split(' ').map((n) => n[0]).join('')}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{order.customer}</p>
          <p className="text-xs text-muted-foreground">{order.email}</p>
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Package className="w-4 h-4" />
          <span className="text-xs truncate max-w-[150px]">{order.product}</span>
        </div>
        <span className="text-sm font-semibold text-foreground">${order.amount.toFixed(2)}</span>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{order.date}</span>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-muted transition-colors">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg hover:bg-muted transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
