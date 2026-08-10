import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import {
  DashboardPage,
  SettingsPage,
  OrdersPage,
  ProductsPage,
  CustomersPage,
  AnalyticsPage,
} from './pages';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/notifications" element={<DashboardPage />} />
          <Route path="/profile" element={<SettingsPage />} />
          <Route path="/activity" element={<DashboardPage />} />
          <Route path="/help" element={<SettingsPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
