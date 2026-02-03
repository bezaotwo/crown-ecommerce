import { MOCK_PRODUCTS } from '../constants';

export interface ProductSalesData {
  id: string;
  title: string;
  price: number;
  brand: string;
  category: string;
  revenue: number;
  unitsSold: number;
  conversionRate: number;
  avgOrderValue: number;
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalOrders: number;
  totalVisitors: number;
  averageOrderValue: number;
  conversionRate: string;
  topSellingProducts: ProductSalesData[];
  revenueByCategory: { category: string; revenue: number }[];
  dailyRevenue: { date: string; revenue: number; orders: number }[];
}

/**
 * Generate mock sales data for products based on realistic luxury pricing patterns
 */
export const generateMockSalesData = (): ProductSalesData[] => {
  return MOCK_PRODUCTS.map((product) => {
    const priceRange = product.price;
    let baseSalesVolume = 0;
    let conversionFactor = 0;

    if (priceRange > 100000) {
      baseSalesVolume = Math.floor(Math.random() * 8) + 2;
      conversionFactor = 0.015;
    } else if (priceRange > 50000) {
      baseSalesVolume = Math.floor(Math.random() * 15) + 5;
      conversionFactor = 0.025;
    } else if (priceRange > 20000) {
      baseSalesVolume = Math.floor(Math.random() * 30) + 10;
      conversionFactor = 0.035;
    } else if (priceRange > 5000) {
      baseSalesVolume = Math.floor(Math.random() * 50) + 20;
      conversionFactor = 0.05;
    } else {
      baseSalesVolume = Math.floor(Math.random() * 80) + 40;
      conversionFactor = 0.08;
    }

    const unitsSold = baseSalesVolume;
    const revenue = unitsSold * product.price;

    return {
      id: product.id,
      title: product.title,
      price: product.price,
      brand: product.brand,
      category: product.category,
      revenue,
      unitsSold,
      conversionRate: conversionFactor * 100,
      avgOrderValue: product.price,
    };
  });
};

export const generateDashboardMetrics = (): DashboardMetrics => {
  const salesData = generateMockSalesData();

  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = salesData.reduce((sum, item) => sum + item.unitsSold, 0);
  const totalVisitors = Math.floor(totalOrders / 0.035) + Math.floor(Math.random() * 500);

  const topSellingProducts = [...salesData]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  const categoryMap = new Map<string, number>();
  salesData.forEach((item) => {
    categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + item.revenue);
  });
  const revenueByCategory = Array.from(categoryMap.entries()).map(([category, revenue]) => ({
    category,
    revenue,
  }));

  const dailyRevenue = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dayOfWeek = date.getDay();
    const weekendMultiplier = dayOfWeek === 0 || dayOfWeek === 6 ? 1.35 : 1;
    const randomVariation = 0.8 + Math.random() * 0.4;
    const dailyBase = (totalRevenue / 30) * weekendMultiplier * randomVariation;

    return {
      date: date.toLocaleDateString('tr-TR', { month: 'short', day: 'numeric' }),
      revenue: Math.floor(dailyBase),
      orders: Math.floor((dailyBase / totalRevenue) * totalOrders),
    };
  });

  return {
    totalRevenue,
    totalOrders,
    totalVisitors,
    averageOrderValue: Math.floor(totalRevenue / totalOrders),
    conversionRate: ((totalOrders / totalVisitors) * 100).toFixed(2),
    topSellingProducts,
    revenueByCategory,
    dailyRevenue,
  };
};
