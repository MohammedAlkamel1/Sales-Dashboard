import { DollarSign, ShoppingBag, Package, Users, ChevronRight } from 'lucide-react';
import {
  Layout,
  StatCard,
  ChartCard,
  OrdersTable,
  ProductsList,
  CustomersList,
  AnalyticsPanel,
  ActivityFeed,
  MobileOrderCard,
} from '../components';
import {
  kpiData,
  recentOrders,
  topProducts,
  customers,
  recentActivity,
  salesData,
} from '../data/mockData';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export function DashboardPage() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back! Here's what's happening with your store today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select className="px-4 py-2.5 rounded-xl bg-card border border-border text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all cursor-pointer">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="ytd">Year to date</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Sales"
            value={kpiData.totalSales.value.toLocaleString()}
            change={kpiData.totalSales.change}
            trend={kpiData.totalSales.trend}
            icon={DollarSign}
            iconColor="text-primary"
            iconBgColor="bg-primary/10"
          />
          <StatCard
            title="Revenue"
            value={kpiData.revenue.value.toLocaleString()}
            change={kpiData.revenue.change}
            trend={kpiData.revenue.trend}
            icon={ShoppingBag}
            iconColor="text-secondary"
            iconBgColor="bg-secondary/10"
            prefix="$"
          />
          <StatCard
            title="Total Orders"
            value={kpiData.orders.value.toLocaleString()}
            change={kpiData.orders.change}
            trend={kpiData.orders.trend}
            icon={Package}
            iconColor="text-accent"
            iconBgColor="bg-accent/10"
          />
          <StatCard
            title="Total Customers"
            value={kpiData.customers.value.toLocaleString()}
            change={kpiData.customers.change}
            trend={kpiData.customers.trend}
            icon={Users}
            iconColor="text-purple-500"
            iconBgColor="bg-purple-500/10"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartCard
              title="Sales Overview"
              subtitle="Sales and revenue comparison over time"
            >
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2B5D3A" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2B5D3A" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#4A90E2" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.15} />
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
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#2B5D3A"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorSales)"
                      name="Sales"
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#4A90E2"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                      name="Revenue"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Sales</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="text-sm text-muted-foreground">Revenue</span>
                </div>
              </div>
            </ChartCard>
          </div>

          <div className="lg:col-span-1">
            <ChartCard
              title="Recent Activity"
              subtitle="Latest updates from your store"
              action={
                <Link
                  to="/activity"
                  className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  View all
                  <ChevronRight className="w-4 h-4" />
                </Link>
              }
            >
              <ActivityFeed activities={recentActivity} />
            </ChartCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">Recent Orders</h3>
                <p className="text-sm text-muted-foreground">Latest customer orders</p>
              </div>
              <Link
                to="/orders"
                className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                View all
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="hidden md:block">
              <OrdersTable orders={recentOrders} />
            </div>

            <div className="md:hidden p-4 space-y-3">
              {recentOrders.slice(0, 4).map((order) => (
                <MobileOrderCard key={order.id} order={order} />
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">Top Products</h3>
                <p className="text-sm text-muted-foreground">Best performing products</p>
              </div>
              <Link
                to="/products"
                className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                View all
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="p-4 sm:p-6">
              <ProductsList products={topProducts.slice(0, 3)} />
            </div>
          </div>
        </div>

        <AnalyticsPanel showCharts />

        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Top Customers</h3>
              <p className="text-sm text-muted-foreground">Your most valuable customers</p>
            </div>
            <Link
              to="/customers"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="p-4 sm:p-6">
            <CustomersList customers={customers} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
