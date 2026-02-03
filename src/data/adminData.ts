export const adminData = {
  title: "Luxury Analytics",
  monthlyRevenue: 50000,
  revenueData: [
    { month: "Ocak", revenue: 35000, expenses: 12000 },
    { month: "Şubat", revenue: 38000, expenses: 13000 },
    { month: "Mart", revenue: 42000, expenses: 14000 },
    { month: "Nisan", revenue: 46000, expenses: 15000 },
    { month: "Mayıs", revenue: 48000, expenses: 15500 },
    { month: "Haziran", revenue: 50000, expenses: 16000 },
  ],
  salesByCategory: [
    { name: "Kadın", value: 45, fill: "#8B0000" },
    { name: "Erkek", value: 35, fill: "#D4A574" },
    { name: "Aksesuar", value: 20, fill: "#F5F5DC" },
  ],
  recentOrders: [
    {
      id: 1,
      customerName: "Ayşe Yılmaz",
      amount: 2500,
      status: "Teslim Edildi",
      date: "2026-02-01",
    },
    {
      id: 2,
      customerName: "Mehmet Kaya",
      amount: 1800,
      status: "Kargolandı",
      date: "2026-02-02",
    },
    {
      id: 3,
      customerName: "Elif Demir",
      amount: 3200,
      status: "Teslim Edildi",
      date: "2026-02-01",
    },
    {
      id: 4,
      customerName: "Kerem Arslan",
      amount: 1500,
      status: "Beklemede",
      date: "2026-02-02",
    },
    {
      id: 5,
      customerName: "Zeynep Çelik",
      amount: 2800,
      status: "Kargolandı",
      date: "2026-02-02",
    },
  ],
  stats: {
    totalRevenue: "$50,000",
    activeOrders: 156,
    totalVisitors: 2847,
  },
};
