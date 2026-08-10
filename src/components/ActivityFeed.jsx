import {
  ShoppingCart,
  UserPlus,
  DollarSign,
  AlertTriangle,
  Truck,
} from 'lucide-react';

const iconMap = {
  'shopping-cart': ShoppingCart,
  'user-plus': UserPlus,
  'dollar-sign': DollarSign,
  'alert-triangle': AlertTriangle,
  'truck': Truck,
};

const typeStyles = {
  order: { bg: 'bg-primary/10', text: 'text-primary' },
  customer: { bg: 'bg-secondary/10', text: 'text-secondary' },
  payment: { bg: 'bg-success/10', text: 'text-success' },
  product: { bg: 'bg-accent/10', text: 'text-accent' },
};

export function ActivityFeed({ activities }) {
  return (
    <div className="space-y-4">
      {activities.map((activity, index) => {
        const Icon = iconMap[activity.icon] || ShoppingCart;
        const styles = typeStyles[activity.type] || typeStyles.order;

        return (
          <div
            key={activity.id}
            className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all duration-300 animate-slideUp"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className={`w-10 h-10 rounded-xl ${styles.bg} flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${styles.text}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-relaxed">{activity.message}</p>
              <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
          </div>
        );
      })}
    </div>
  );
}
