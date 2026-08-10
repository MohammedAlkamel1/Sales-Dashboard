// KPI Data
export const kpiData = {
  totalSales: {
    value: 125430,
    change: 12.5,
    trend: 'up',
  },
  revenue: {
    value: 89450,
    change: 8.2,
    trend: 'up',
  },
  orders: {
    value: 1245,
    change: -2.4,
    trend: 'down',
  },
  customers: {
    value: 892,
    change: 15.3,
    trend: 'up',
  },
};

// Sales Chart Data
export const salesData = [
  { month: 'Jan', sales: 4200, revenue: 2850 },
  { month: 'Feb', sales: 3800, revenue: 3200 },
  { month: 'Mar', sales: 5100, revenue: 4100 },
  { month: 'Apr', sales: 4600, revenue: 3850 },
  { month: 'May', sales: 5800, revenue: 4500 },
  { month: 'Jun', sales: 6200, revenue: 5100 },
  { month: 'Jul', sales: 5900, revenue: 4800 },
  { month: 'Aug', sales: 6800, revenue: 5600 },
  { month: 'Sep', sales: 7200, revenue: 6100 },
  { month: 'Oct', sales: 7800, revenue: 6500 },
  { month: 'Nov', sales: 8500, revenue: 7200 },
  { month: 'Dec', sales: 9200, revenue: 8100 },
];

// Revenue by Category
export const categoryData = [
  { name: 'Electronics', value: 4200, color: '#4A90E2' },
  { name: 'Clothing', value: 3200, color: '#2B5D3A' },
  { name: 'Home & Garden', value: 2800, color: '#F5A623' },
  { name: 'Sports', value: 2100, color: '#9B59B6' },
  { name: 'Books', value: 1500, color: '#E74C3C' },
];

// Recent Orders
export const recentOrders = [
  {
    id: 'ORD-001',
    customer: 'Sarah Ahmed',
    email: 'sarah.ahmed@email.com',
    product: 'Wireless Headphones Pro',
    amount: 299.99,
    status: 'delivered',
    date: '2024-01-15',
  },
  {
    id: 'ORD-002',
    customer: 'Maha Ali',
    email: 'maha.ali@email.com',
    product: 'Smart Watch Series 5',
    amount: 449.99,
    status: 'shipped',
    date: '2024-01-14',
  },
  {
    id: 'ORD-003',
    customer: 'Emma Nassar',
    email: 'emma.w@email.com',
    product: 'Premium Leather Bag',
    amount: 189.99,
    status: 'processing',
    date: '2024-01-14',
  },
  {
    id: 'ORD-004',
    customer: 'kamel Farhan',
    email: 'kamel.f@email.com',
    product: 'Running Shoes Elite',
    amount: 159.99,
    status: 'pending',
    date: '2024-01-13',
  },
  {
    id: 'ORD-005',
    customer: 'Mosa Abdullah',
    email: 'lisa.a@email.com',
    product: 'Bluetooth Speaker',
    amount: 129.99,
    status: 'delivered',
    date: '2024-01-13',
  },
  {
    id: 'ORD-006',
    customer: 'kamel Ali',
    email: 'kamel.a@email.com',
    product: 'Gaming Keyboard RGB',
    amount: 179.99,
    status: 'shipped',
    date: '2024-01-12',
  },
];

// Top Products
export const topProducts = [
  {
    id: 'PRD-001',
    name: 'Wireless Headphones Pro',
    category: 'Electronics',
    price: 299.99,
    stock: 45,
    sold: 234,
    revenue: 70197.66,
    image: 'headphones',
    status: 'in-stock',
  },
  {
    id: 'PRD-002',
    name: 'Smart Watch Series 5',
    category: 'Electronics',
    price: 449.99,
    stock: 12,
    sold: 189,
    revenue: 85048.11,
    image: 'watch',
    status: 'low-stock',
  },
  {
    id: 'PRD-003',
    name: 'Premium Leather Bag',
    category: 'Fashion',
    price: 189.99,
    stock: 78,
    sold: 156,
    revenue: 29638.44,
    image: 'bag',
    status: 'in-stock',
  },
  {
    id: 'PRD-004',
    name: 'Running Shoes Elite',
    category: 'Sports',
    price: 159.99,
    stock: 0,
    sold: 312,
    revenue: 49916.88,
    image: 'shoes',
    status: 'out-of-stock',
  },
  {
    id: 'PRD-005',
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    price: 129.99,
    stock: 56,
    sold: 145,
    revenue: 18848.55,
    image: 'speaker',
    status: 'in-stock',
  },
  {
    id: 'PRD-006',
    name: 'Gaming Keyboard RGB',
    category: 'Electronics',
    price: 179.99,
    stock: 23,
    sold: 98,
    revenue: 17639.02,
    image: 'keyboard',
    status: 'in-stock',
  },
];

// Customers
export const customers = [
  {
    id: 'CUS-001',
    name: 'Sarah Ahmed',
    email: 'sarah.ahmed@email.com',
    orders: 12,
    spent: 2340.50,
    lastOrder: '2024-01-15',
    status: 'active',
    avatar: 'SJ',
    joinDate: '2023-03-12',
  },
  {
    id: 'CUS-002',
    name: 'Maryam Saeed',
    email: 'm.Saeed@email.com',
    orders: 8,
    spent: 1890.20,
    lastOrder: '2024-01-14',
    status: 'active',
    avatar: 'MC',
    joinDate: '2023-05-08',
  },
  {
    id: 'CUS-003',
    name: 'Emma Amora',
    email: 'emma.amora@email.com',
    orders: 15,
    spent: 3450.75,
    lastOrder: '2024-01-14',
    status: 'active',
    avatar: 'EW',
    joinDate: '2022-11-20',
  },
  {
    id: 'CUS-004',
    name: 'khalid Saad',
    email: 'khalid.saad@email.com',
    orders: 5,
    spent: 890.30,
    lastOrder: '2024-01-13',
    status: 'inactive',
    avatar: 'JB',
    joinDate: '2023-08-15',
  },
  {
    id: 'CUS-005',
    name: 'Ali Hassan',
    email: 'ali.hassan@email.com',
    orders: 22,
    spent: 5670.90,
    lastOrder: '2024-01-13',
    status: 'active',
    avatar: 'LA',
    joinDate: '2022-06-01',
  },
];

// Recent Activity
export const recentActivity = [
  {
    id: 'ACT-001',
    type: 'order',
    message: 'New order #ORD-001 placed by Sarah Ahmed',
    time: '2 minutes ago',
    icon: 'shopping-cart',
  },
  {
    id: 'ACT-002',
    type: 'customer',
    message: 'New customer Emma Amora registered',
    time: '15 minutes ago',
    icon: 'user-plus',
  },
  {
    id: 'ACT-003',
    type: 'payment',
    message: 'Payment of $299.99 received for order #ORD-001',
    time: '20 minutes ago',
    icon: 'dollar-sign',
  },
  {
    id: 'ACT-004',
    type: 'product',
    message: 'Product "Running Shoes Elite" is now out of stock',
    time: '1 hour ago',
    icon: 'alert-triangle',
  },
  {
    id: 'ACT-005',
    type: 'order',
    message: 'Order #ORD-002 marked as shipped',
    time: '2 hours ago',
    icon: 'truck',
  },
];

// Notifications
export const notifications = [
  {
    id: 'NOT-001',
    title: 'New Order Received',
    message: 'Order #ORD-001 has been placed',
    time: '2 min ago',
    read: false,
    type: 'order',
  },
  {
    id: 'NOT-002',
    title: 'Low Stock Alert',
    message: 'Smart Watch Series 5 has only 12 items left',
    time: '1 hour ago',
    read: false,
    type: 'alert',
  },
  {
    id: 'NOT-003',
    title: 'Payment Received',
    message: 'Payment of $449.99 has been processed',
    time: '2 hours ago',
    read: true,
    type: 'payment',
  },
  {
    id: 'NOT-004',
    title: 'New Review',
    message: 'Sarah Ahmed left a 5-star review',
    time: '3 hours ago',
    read: true,
    type: 'info',
  },
];

// Analytics Data
export const analyticsData = {
  conversionRate: {
    value: 3.2,
    change: 0.5,
    trend: 'up',
  },
  averageOrderValue: {
    value: 89.5,
    change: 4.2,
    trend: 'up',
  },
  customerRetention: {
    value: 87,
    change: -1.5,
    trend: 'down',
  },
  cartAbandonment: {
    value: 24.5,
    change: -3.2,
    trend: 'up',
  },
};

// User Profile
export const userProfile = {
  name: 'Mohammed Alkamel',
  email: 'mohammed.alkamel@admin.com',
  role: 'The Admin of Store',
  avatar: 'MA',
};
