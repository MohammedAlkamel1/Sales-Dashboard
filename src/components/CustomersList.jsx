import { Mail, ShoppingBag, Calendar, ChevronRight } from 'lucide-react';

const statusStyles = {
  active: {
    bg: 'bg-success/10',
    text: 'text-success',
    label: 'Active',
  },
  inactive: {
    bg: 'bg-muted',
    text: 'text-muted-foreground',
    label: 'Inactive',
  },
};

export function CustomersList({ customers }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {customers.map((customer) => {
        const status = statusStyles[customer.status];

        return (
          <div
            key={customer.id}
            className="group bg-card rounded-xl border border-border p-5 hover:shadow-lg hover:border-primary/20 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-semibold text-lg">
                  {customer.avatar}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
                  customer.status === 'active' ? 'bg-success' : 'bg-muted'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-foreground truncate">{customer.name}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
                    {status.label}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{customer.email}</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Orders</p>
                <p className="text-lg font-bold text-foreground">{customer.orders}</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Spent</p>
                <p className="text-lg font-bold text-foreground">${Math.round(customer.spent)}</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground mb-1">Rating</p>
                <p className="text-lg font-bold text-accent">4.8</p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Joined {customer.joinDate}
                </span>
              </div>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100">
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CustomerRow({ customer }) {
  const status = statusStyles[customer.status];

  return (
    <div className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-medium text-sm">
        {customer.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{customer.name}</p>
        <p className="text-xs text-muted-foreground truncate">{customer.email}</p>
      </div>
      <div className="hidden sm:block text-center px-3">
        <p className="text-sm font-medium text-foreground">{customer.orders}</p>
        <p className="text-xs text-muted-foreground">Orders</p>
      </div>
      <div className="hidden md:block text-center px-3">
        <p className="text-sm font-medium text-foreground">${customer.spent.toFixed(0)}</p>
        <p className="text-xs text-muted-foreground">Spent</p>
      </div>
      <div className="hidden lg:block text-center px-3">
        <p className="text-sm text-muted-foreground">{customer.lastOrder}</p>
        <p className="text-xs text-muted-foreground">Last Order</p>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
        {status.label}
      </span>
    </div>
  );
}
