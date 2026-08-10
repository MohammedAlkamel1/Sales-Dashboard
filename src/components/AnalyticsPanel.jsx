import { TrendingUp, TrendingDown, Target, ShoppingCart, Users, AlertTriangle } from 'lucide-react';
import { ChartCard } from './ChartCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { categoryData, analyticsData, salesData } from '../data/mockData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer as ResponsiveContainer2,
} from 'recharts';

export function AnalyticsPanel({ showCharts = true }) {
  const metrics = [
    {
      title: 'Conversion Rate',
      value: `${analyticsData.conversionRate.value}%`,
      change: analyticsData.conversionRate.change,
      trend: analyticsData.conversionRate.trend,
      icon: Target,
      color: 'primary',
    },
    {
      title: 'Avg. Order Value',
      value: `$${analyticsData.averageOrderValue.value}`,
      change: analyticsData.averageOrderValue.change,
      trend: analyticsData.averageOrderValue.trend,
      icon: ShoppingCart,
      color: 'secondary',
    },
    {
      title: 'Customer Retention',
      value: `${analyticsData.customerRetention.value}%`,
      change: analyticsData.customerRetention.change,
      trend: analyticsData.customerRetention.trend,
      icon: Users,
      color: 'accent',
    },
    {
      title: 'Cart Abandonment',
      value: `${analyticsData.cartAbandonment.value}%`,
      change: analyticsData.cartAbandonment.change,
      trend: analyticsData.cartAbandonment.trend,
      icon: AlertTriangle,
      color: 'danger',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            primary: { bg: 'bg-primary/10', text: 'text-primary' },
            secondary: { bg: 'bg-secondary/10', text: 'text-secondary' },
            accent: { bg: 'bg-accent/10', text: 'text-accent' },
            danger: { bg: 'bg-danger/10', text: 'text-danger' },
          };
          const colors = colorClasses[metric.color];
          const isGood = metric.trend === 'up' && metric.color !== 'danger';

          return (
            <div
              key={index}
              className="bg-card rounded-xl border border-border p-4 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${colors.text}`} />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-xs text-muted-foreground">{metric.title}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <p className="text-xl font-bold text-foreground">{metric.value}</p>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {isGood ? (
                    <TrendingUp className="w-3 h-3 text-success" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-danger" />
                  )}
                  <span className={`text-xs font-medium ${isGood ? 'text-success' : 'text-danger'}`}>
                    {Math.abs(metric.change)}%
                  </span>
                  <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showCharts && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="Revenue Trend"
            subtitle="Monthly revenue over the last 12 months"
          >
            <div className="h-72">
              <ResponsiveContainer2 width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2B5D3A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2B5D3A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.2} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    stroke="currentColor"
                    opacity={0.5}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                    stroke="currentColor"
                    opacity={0.5}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#2B5D3A"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer2>
            </div>
          </ChartCard>

          <ChartCard
            title="Sales by Category"
            subtitle="Distribution of sales across product categories"
          >
            <div className="h-72 flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                    }}
                  />
                  <Legend
                    verticalAlign="middle"
                    align="right"
                    layout="vertical"
                    iconType="circle"
                    iconSize={10}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      )}
    </div>
  );
}
