import React, { useMemo, useState } from 'react';
import { X, LogOut, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { generateDashboardMetrics } from '../utils/adminAnalytics';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const metrics = useMemo(() => generateDashboardMetrics(), []);
  const [activeTab, setActiveTab] = useState<'overview' | 'products'>('overview');

  if (!isOpen) return null;

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    onClose();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const COLORS = ['#8B0000', '#D4A574', '#F5F5DC', '#A0826D', '#6B4423', '#C19A6B', '#8B7355', '#A0826D'];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dashboard Container */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="min-h-screen bg-gradient-to-br from-beige-50 via-white to-beige-100 p-4 md:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 bg-white rounded-2xl shadow-lg p-6 border-2 border-maroon-900/10">
            <div>
              <h1 className="font-serif text-4xl font-bold text-maroon-900">CROWN Analytics</h1>
              <p className="text-gray-600 text-sm mt-1">Sistem Kontrol Paneli • 30 Gün Analiz</p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg transition-all font-semibold"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Çıkış</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-beige-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-maroon-900" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-maroon-900 text-white shadow-lg'
                  : 'bg-white text-maroon-900 border-2 border-maroon-900/20 hover:border-maroon-900'
              }`}
            >
              Genel Bakış
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'products'
                  ? 'bg-maroon-900 text-white shadow-lg'
                  : 'bg-white text-maroon-900 border-2 border-maroon-900/20 hover:border-maroon-900'
              }`}
            >
              Ürün Performansı
            </button>
          </div>

          {activeTab === 'overview' && (
            <>
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Revenue */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-maroon-900">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Toplam Gelir</p>
                      <p className="font-sans text-4xl font-black text-maroon-900 mt-3 leading-tight break-words">
                        {formatCurrency(metrics.totalRevenue)}
                      </p>
                    </div>
                    <TrendingUp className="text-maroon-900/20 flex-shrink-0 ml-2" size={48} />
                  </div>
                </div>

                {/* Total Orders */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-amber-600">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Toplam Sipariş</p>
                      <p className="font-sans text-5xl font-black text-amber-700 mt-3 leading-tight">{metrics.totalOrders}</p>
                    </div>
                    <ShoppingCart className="text-amber-600/20 flex-shrink-0 ml-2" size={48} />
                  </div>
                </div>

                {/* Total Visitors */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Ziyaretçiler</p>
                      <p className="font-sans text-5xl font-black text-blue-700 mt-3 leading-tight">{metrics.totalVisitors}</p>
                    </div>
                    <Users className="text-blue-600/20 flex-shrink-0 ml-2" size={48} />
                  </div>
                </div>

                {/* Conversion Rate */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Dönüşüm Oranı</p>
                      <p className="font-sans text-5xl font-black text-green-700 mt-3 leading-tight">{metrics.conversionRate}%</p>
                    </div>
                    <TrendingUp className="text-green-600/20 flex-shrink-0 ml-2" size={48} />
                  </div>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Revenue Trend */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="font-serif text-xl font-bold text-maroon-900 mb-6">Son 30 Gün - Gelir Trendi</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={metrics.dailyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
                      <YAxis stroke="#9CA3AF" fontSize={13} fontWeight="bold" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1F2937',
                          border: '2px solid #8B0000',
                          borderRadius: '8px',
                          color: '#F5F5DC',
                          fontSize: '13px',
                          fontWeight: 'bold',
                        }}
                        formatter={(value) => formatCurrency(value as number)}
                      />
                      <Legend wrapperStyle={{ fontSize: '13px', fontWeight: 'bold' }} />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#8B0000"
                        strokeWidth={3}
                        dot={{ fill: '#8B0000', r: 5 }}
                        name="Gelir (₺)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Category Distribution */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="font-serif text-xl font-bold text-maroon-900 mb-6">Kategoriye Göre Gelir</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={metrics.revenueByCategory}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        label={({ category, revenue }) => `${category}: ${formatCurrency(revenue)}`}
                        outerRadius={80}
                        fill="#8B0000"
                        dataKey="revenue"
                      >
                        {metrics.revenueByCategory.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value) => formatCurrency(value as number)}
                        contentStyle={{
                          fontSize: '13px',
                          fontWeight: 'bold',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Orders Trend */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <h3 className="font-serif text-xl font-bold text-maroon-900 mb-6">Son 30 Gün - Sipariş Trendi</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={metrics.dailyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
                    <YAxis stroke="#9CA3AF" fontSize={13} fontWeight="bold" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1F2937',
                        border: '2px solid #8B0000',
                        borderRadius: '8px',
                        color: '#F5F5DC',
                        fontSize: '13px',
                        fontWeight: 'bold',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '13px', fontWeight: 'bold' }} />
                    <Bar dataKey="orders" fill="#D4A574" name="Siparişler" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <div className="bg-white rounded-2xl shadow-lg p-6 overflow-x-auto">
              <h3 className="font-serif text-xl font-bold text-maroon-900 mb-6">En İyi Satış Yapan Ürünler</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-beige-200">
                    <th className="text-left py-4 px-4 font-semibold text-maroon-900">Ürün Adı</th>
                    <th className="text-left py-4 px-4 font-semibold text-maroon-900">Marka</th>
                    <th className="text-left py-4 px-4 font-semibold text-maroon-900">Kategori</th>
                    <th className="text-right py-4 px-4 font-semibold text-maroon-900 text-base">Birim Fiyat</th>
                    <th className="text-right py-4 px-4 font-semibold text-maroon-900 text-base">Satış Adedi</th>
                    <th className="text-right py-4 px-4 font-semibold text-maroon-900 text-base">Toplam Gelir</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.topSellingProducts.map((product, idx) => (
                    <tr key={product.id} className={`border-b border-beige-100 hover:bg-beige-50 transition-colors ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-beige-50/30'
                    }`}>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-gray-900">{product.title}</span>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{product.brand}</td>
                      <td className="py-4 px-4">
                        <span className="bg-maroon-900/10 text-maroon-900 px-3 py-1 rounded-full text-xs font-semibold">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-mono font-bold text-gray-900 text-base">{formatCurrency(product.price)}</td>
                      <td className="py-4 px-4 text-right font-sans font-black text-blue-600 text-base">{product.unitsSold}</td>
                      <td className="py-4 px-4 text-right font-sans font-black text-maroon-900 text-base">{formatCurrency(product.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;