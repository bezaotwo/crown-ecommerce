import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { LogOut } from 'lucide-react';
import { adminData } from '../src/data/adminData';
import '../styles/AdminDashboard.css';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">{adminData.title}</h1>
        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          Çıkış Yap
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards-container">
        <div className="stat-card">
          <h3 className="stat-label">Aylık Gelir</h3>
          <p className="stat-value">{adminData.stats.totalRevenue}</p>
          <p className="stat-subtitle">6 ayda %45 artış</p>
        </div>

        <div className="stat-card">
          <h3 className="stat-label">Aktif Siparişler</h3>
          <p className="stat-value">{adminData.stats.activeOrders}</p>
          <p className="stat-subtitle">Bu ay işlenmekte</p>
        </div>

        <div className="stat-card">
          <h3 className="stat-label">Ziyaretçiler</h3>
          <p className="stat-value">{adminData.stats.totalVisitors}</p>
          <p className="stat-subtitle">Aktif kullanıcılar</p>
        </div>
      </div>

      {/* Charts Container */}
      <div className="charts-container">
        {/* Line Chart */}
        <div className="chart-card">
          <h2 className="chart-title">Gelir vs Gider Trendi</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={adminData.revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 0, 0, 0.2)" />
              <XAxis dataKey="month" stroke="rgba(245, 245, 220, 0.6)" />
              <YAxis stroke="rgba(245, 245, 220, 0.6)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 20, 20, 0.95)',
                  border: '1px solid rgba(139, 0, 0, 0.5)',
                  borderRadius: '8px',
                  color: '#F5F5DC',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#8B0000"
                strokeWidth={3}
                dot={{ fill: '#8B0000', r: 5 }}
                activeDot={{ r: 7 }}
                name="Gelir"
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#D4A574"
                strokeWidth={2}
                dot={{ fill: '#D4A574', r: 4 }}
                name="Gider"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="chart-card">
          <h2 className="chart-title">Kategoriye Göre Satışlar</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={adminData.salesByCategory}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {adminData.salesByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(20, 20, 20, 0.95)',
                  border: '1px solid rgba(139, 0, 0, 0.5)',
                  borderRadius: '8px',
                  color: '#F5F5DC',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="orders-card">
        <h2 className="chart-title">Son Siparişler</h2>
        <div className="orders-table">
          <div className="table-header">
            <div className="table-cell">Müşteri</div>
            <div className="table-cell">Tutar</div>
            <div className="table-cell">Durum</div>
            <div className="table-cell">Tarih</div>
          </div>
          {adminData.recentOrders.map((order) => (
            <div key={order.id} className="table-row">
              <div className="table-cell">{order.customerName}</div>
              <div className="table-cell">₺{order.amount}</div>
              <div className="table-cell">
                <span className={`status-badge status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                  {order.status}
                </span>
              </div>
              <div className="table-cell">{order.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
