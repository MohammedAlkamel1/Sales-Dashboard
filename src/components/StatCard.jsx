import { TrendingUp, TrendingDown } from 'lucide-react';

export function StatCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  iconColor = 'text-primary',
  iconBgColor = 'bg-primary/10',
  prefix = '',
  suffix = '',
}) {
  const isPositive = trend === 'up' && change > 0;
  const isNegative = trend === 'down' && change < 0;
  const isGood = isPositive || isNegative;

  return (
    <div className="bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:border-primary/20">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            {prefix && <span className="text-lg text-muted-foreground">{prefix}</span>}
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">{value}</h3>
            {suffix && <span className="text-lg text-muted-foreground">{suffix}</span>}
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`
                flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
                ${isGood
                  ? 'bg-success/10 text-success'
                  : change === 0
                    ? 'bg-muted text-muted-foreground'
                    : 'bg-danger/10 text-danger'
                }
              `}
            >
              {isGood ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{Math.abs(change)}%</span>
            </div>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-xl ${iconBgColor} flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}
