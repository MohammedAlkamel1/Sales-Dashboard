export function ChartCard({
  title,
  subtitle,
  icon: Icon,
  children,
  className = '',
  action,
}) {
  return (
    <div className={`bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 ${className}`}>
      <div className="p-4 sm:p-6 border-b border-border">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
