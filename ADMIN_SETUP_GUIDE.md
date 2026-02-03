# 🏰 Admin Dashboard Setup Guide

## Quick Start

### Access the Admin Panel

1. **Secret Trigger**: Click the CROWN logo 3 times rapidly (within 2 seconds)
   - This navigates to `/admin-login`

2. **Login Credentials**:
   - Username: `admin`
   - Password: `admin`

3. **Dashboard Features**:
   - Monthly Revenue: ~$50,000 with 6-month upward trend
   - 3 Stat Cards: Revenue, Active Orders, Total Visitors
   - LineChart: Revenue vs Expenses (dual lines with smooth curves)
   - PieChart (Donut): Sales breakdown by category (Kadın, Erkek, Aksesuar)
   - Recent Orders Table: 5 recent transactions with status badges
   - Logout: Clears `isAdmin` from localStorage and returns to home

---

## 📁 File Structure

### Data Layer
- **`src/data/adminData.ts`** - Mock analytics data with Turkish categories

### Authentication
- **`components/PrivateRoute.tsx`** - HOC checking `localStorage.isAdmin === 'true'`
- **`pages/AdminLogin.tsx`** - Glassmorphic login form (Maroon/Beige theme)

### Dashboard
- **`pages/AdminDashboard.tsx`** - Main dashboard with Recharts visualizations
- **`styles/AdminLogin.css`** - Login page styling
- **`styles/AdminDashboard.css`** - Dashboard styling (Dark mode, responsive)

### Routing
- **`App.tsx`** - Updated with `/admin-login` and `/admin-dashboard` routes
- **`components/Logo.tsx`** - Triple-click secret trigger

---

## 🎨 Design System

### Colors
- **Primary**: Maroon (#8B0000)
- **Accent**: Beige (#F5F5DC)
- **Background**: Dark gradient (0f0f0f → 1a1a1a)
- **Gold/Tan**: #D4A574

### UI Elements
- **Glassmorphism**: Semi-transparent backgrounds with backdrop-filter blur
- **Status Badges**: Green (Teslim Edildi), Yellow (Kargolandı), Red (Beklemede)
- **Typography**: Playfair Display (headings), Inter (body)

---

## 🔐 Security Notes

⚠️ **Demo credentials hardcoded for testing only**
- Production: Implement proper authentication (JWT, OAuth, etc.)
- Store credentials in environment variables
- Add rate limiting to prevent brute force

---

## 📊 Charts & Data

### LineChart (Recharts)
- **X-axis**: 6 months (Ocak → Haziran)
- **Y-axis**: Amount in Turkish Lira
- **Lines**: Revenue (Maroon) + Expenses (Tan)
- **Tooltip**: Custom dark-themed with Maroon border

### PieChart (Donut)
- **Data**: Kadın (45%), Erkek (35%), Aksesuar (20%)
- **Colors**: Maroon, Tan, Beige
- **Inner Radius**: 80px (creates donut effect)

### Orders Table
- **Columns**: Customer Name, Amount (₺), Status, Date
- **Responsive**: Stacks on mobile with flexible labels

---

## ✨ Responsive Breakpoints

- **Desktop**: Full grid layout
- **Tablet (≤768px)**: Single column for charts
- **Mobile (≤480px)**: Simplified padding, stacked table

---

## 🚀 Next Steps (Optional Enhancements)

1. Add real API integration for dynamic data
2. Implement export-to-CSV feature
3. Add date range filters
4. Real-time notifications for new orders
5. Admin user management
6. Advanced analytics (heatmaps, user flow)

---

**Build Status**: ✅ All TypeScript files compile with zero errors
**Browser Compatibility**: Modern browsers with CSS Grid & Backdrop Filter support

