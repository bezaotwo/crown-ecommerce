import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, User, Truck, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../constants';
import { useShop } from '../context/ShopContext';
import CartDrawer from './CartDrawer';
import Logo from './Logo';
import Toast from './Toast';
import CookieConsent from './CookieConsent';
import SearchBox from './SearchBox';
import AdminLoginModal from './AdminLoginModal';
import AdminDashboard from './AdminDashboard';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleCart, cartItems, wishlist, notification, closeNotification, user } = useShop();

  // Check if already authenticated on mount
  useEffect(() => {
    const isAdminAuth = localStorage.getItem('adminAuth') === 'true';
    if (isAdminAuth) {
      setShowAdminDashboard(true);
    }
  }, []);

  const handleAdminLogoClick = () => {
    setShowAdminLogin(true);
  };

  const handleAdminLoginSuccess = () => {
    setShowAdminLogin(false);
    setShowAdminDashboard(true);
  };

  const handleAdminDashboardClose = () => {
    setShowAdminDashboard(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-beige-50">
      <CartDrawer />
      <Toast message={notification.message} show={notification.show} onClose={closeNotification} />
      <CookieConsent />
      
      {/* Admin Portal Modals */}
      <AdminLoginModal 
        isOpen={showAdminLogin} 
        onClose={() => setShowAdminLogin(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />
      <AdminDashboard 
        isOpen={showAdminDashboard} 
        onClose={handleAdminDashboardClose}
      />
      
      {/* Top Banner */}
      <div className="bg-beige-100 text-burgundy-900 text-xs md:text-sm text-center py-2 font-medium tracking-wide border-b border-burgundy-100 flex items-center justify-center gap-2">
        <p>
            1000₺ ve üzeri siparişlerde ücretsiz kargo ve iade
            <span className="opacity-75 ml-1">
              (This is a mock site, made by Beyzanur ACISU)
            </span>
          </p>
      </div>

      {/* Header + Navigation Unified Container */}
      <header className="sticky top-0 z-40 bg-beige-50/95 backdrop-blur-md shadow-lg border-b-2 border-chrome-100">
        <div className="container mx-auto px-4 py-2 md:py-4 relative">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-maroon-900 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <div className="hover:scale-105 transition-transform duration-500">
              <Link to="/">
                <Logo 
                  className="h-10 md:h-14 w-auto" 
                  onAdminClick={handleAdminLogoClick}
                />
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 mx-12 max-w-xl relative">
              <SearchBox />
            </div>

            {/* Icons - Pill-shaped containers */}
            <div className="flex items-center space-x-2 md:space-x-6 text-maroon-900">
              <Link to="/profile" className="hidden md:block hover:text-maroon-600 transition-colors p-2 relative group pill-shape hover:bg-beige-100">
                 <User size={22} strokeWidth={1.5} />
                 {user && (
                   <span className="absolute -bottom-1 -right-1 block w-2.5 h-2.5 bg-green-500 rounded-full border border-white"></span>
                 )}
              </Link>
              <Link to="/wishlist" className="p-2 hover:text-maroon-600 transition-colors relative group pill-shape hover:bg-beige-100">
                <Heart size={22} strokeWidth={1.5} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-0 bg-maroon-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-in zoom-in">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button 
                className="p-2 hover:text-maroon-600 transition-colors relative pill-shape hover:bg-beige-100"
                onClick={() => toggleCart(true)}
              >
                <ShoppingBag size={22} strokeWidth={1.5} />
                {cartItems.length > 0 && (
                  <span className="absolute top-1 right-0 bg-maroon-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar - Mobile */}
          <div className="mt-4 md:hidden relative z-40">
             <SearchBox />
          </div>

          {/* Navigation - Desktop (Integrated into Header) */}
          <nav className="hidden md:flex justify-center mt-6 space-x-12 relative border-t border-beige-200/50 pt-6" onMouseLeave={() => setHoveredMenu(null)}>
            {NAVIGATION_LINKS.map((link) => (
              <div 
                key={link.path}
                onMouseEnter={() => setHoveredMenu(link.label)}
                className="pb-2"
              >
                <Link
                  to={link.path}
                  className={`text-sm font-semibold tracking-widest hover:text-maroon-600 transition-colors pb-1 border-b-2 ${location.pathname === link.path ? 'border-maroon-900 text-maroon-900' : 'border-transparent text-gray-700'}`}
                >
                  {link.label}
                </Link>
                
                {/* Sliding Mega Menu */}
                {hoveredMenu === link.label && link.subCategories && (
                   <div 
                     className="absolute left-0 right-0 top-full pt-4 z-40 animate-in fade-in slide-in-from-top-2 duration-200"
                     onMouseEnter={() => setHoveredMenu(link.label)}
                   >
                     <div className="bg-beige-50 shadow-floating border-t-2 border-chrome-100 w-screen -ml-[calc((100vw-100%)/2)] px-[calc((100vw-100%)/2)]">
                        <div className="container mx-auto px-4 py-8">
                          <div className="grid grid-cols-4 gap-8">
                            {link.subCategories.map((sub, idx) => (
                              <div key={idx}>
                                <div className="mb-4 border-b border-beige-200 pb-2">
                                  <Link 
                                    to={`${link.path}?sub=${sub.title}`}
                                    className="font-serif font-bold text-maroon-900 hover:text-maroon-700 transition-colors block"
                                  >
                                    {sub.title}
                                  </Link>
                                </div>
                                <ul className="space-y-2">
                                  {sub.items.map((item, itemIdx) => (
                                    <li key={itemIdx}>
                                      <Link to={`${link.path}?sub=${item}`} className="text-sm text-gray-600 hover:text-maroon-700 hover:translate-x-1 inline-block transition-transform">
                                        {item}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            {link.featuredImage && (
                              <div className="col-span-1 relative h-64 overflow-hidden group cursor-pointer rounded-2xl">
                                <img src={link.featuredImage} alt="Featured" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                  <span className="bg-beige-50 text-maroon-900 px-4 py-2 text-xs font-bold uppercase tracking-widest pill-shape">Yeni Sezon</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                     </div>
                   </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-beige-50 pt-24 px-6 animate-in slide-in-from-left-full duration-300 overflow-y-auto border-r-2 border-chrome-100">
            <div className="flex flex-col space-y-6 pb-20">
                <div className="border-b border-beige-200 pb-4 mb-2">
                   <Link 
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 text-maroon-900 font-bold text-lg hover:text-maroon-700"
                   >
                     <User size={24} />
                     <span>{user ? 'Hesabım' : 'Giriş Yap / Üye Ol'}</span>
                   </Link>
                </div>

                 {NAVIGATION_LINKS.map((link) => (
                  <div key={link.path}>
                    <Link
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-xl font-serif font-medium text-maroon-900 border-b border-beige-200 pb-2 block hover:text-maroon-700"
                    >
                      {link.label}
                    </Link>
                    {link.subCategories && (
                      <div className="pl-4 mt-2 space-y-2">
                         {link.subCategories.map(sub => (
                            <div key={sub.title}>
                              <Link 
                                to={`${link.path}?sub=${sub.title}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="block text-xs font-bold text-beige-600 uppercase mt-2 hover:text-maroon-900"
                              >
                                {sub.title}
                              </Link>
                              {sub.items.map(item => (
                                <Link 
                                  key={item} 
                                  to={`${link.path}?sub=${item}`}
                                  onClick={() => setIsMenuOpen(false)}
                                  className="block text-sm text-gray-600 py-1 hover:text-maroon-900"
                                >
                                  {item}
                                </Link>
                              ))}
                            </div>
                         ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="footer-deep-maroon py-16">
        <div className="container mx-auto px-4">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
                <div className="mb-6">
                   <Logo className="h-8 w-auto footer-logo" />
                </div>
                <p className="text-sm leading-relaxed font-light footer-paragraph">Lüks stilin ve güncel tasarımların adresi. En özel koleksiyonları sizin için bir araya getiriyoruz.</p>
                
                {/* Social Media Icons */}
                <div className="mt-6 pt-6 border-t border-burgundy-700">
                  <h5 className="text-xs font-bold uppercase tracking-widest footer-heading mb-4">Bizi Takip Edin</h5>
                  <div className="flex gap-3">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-burgundy-800 hover:bg-white hover:text-burgundy-900 rounded-full transition-all duration-300 transform hover:scale-110" title="Instagram">
                      <Instagram size={16} />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-burgundy-800 hover:bg-white hover:text-burgundy-900 rounded-full transition-all duration-300 transform hover:scale-110" title="Twitter/X">
                      <Twitter size={16} />
                    </a>
                    <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-burgundy-800 hover:bg-white hover:text-burgundy-900 rounded-full transition-all duration-300 transform hover:scale-110" title="Pinterest">
                      <Heart size={16} />
                    </a>
                  </div>
                </div>
            </div>

            {/* Links Column 1 - Kurumsal */}
            <div>
                <h4 className="font-bold mb-4 uppercase tracking-wider text-xs footer-heading">Kurumsal</h4>
                <ul className="space-y-2.5 text-sm">
                    <li><a href="#" className="footer-link">Hakkımızda</a></li>
                    <li><a href="#" className="footer-link">Kariyer</a></li>
                    <li><a href="#" className="footer-link">İletişim</a></li>
                </ul>
            </div>

            {/* Links Column 2 - Yardım */}
            <div>
                <h4 className="font-bold mb-4 uppercase tracking-wider text-xs footer-heading">Yardım</h4>
                <ul className="space-y-2.5 text-sm">
                    <li><a href="#" className="footer-link">Sıkça Sorulan Sorular</a></li>
                    <li><a href="#" className="footer-link">Kargo ve Teslimat</a></li>
                    <li><a href="#" className="footer-link">İade Koşulları</a></li>
                </ul>
            </div>

            {/* Links Column 3 - Yasal */}
            <div>
                <h4 className="font-bold mb-4 uppercase tracking-wider text-xs footer-heading">Yasal</h4>
                <ul className="space-y-2.5 text-sm">
                    <li><a href="#" className="footer-link">Gizlilik Politikası</a></li>
                    <li><a href="#" className="footer-link">Mesafeli Satış Sözleşmesi</a></li>
                    <li><a href="#" className="footer-link">Kullanım Şartları</a></li>
                </ul>
            </div>

            {/* Newsletter */}
            <div>
                <h4 className="font-bold mb-4 uppercase tracking-wider text-xs footer-heading">E-Bülten</h4>
                <p className="text-sm mb-4 font-light muted">En son haberlerden haberdar olmak için abone olun.</p>
                <div className="flex flex-col gap-2.5">
                    <input 
                      type="email" 
                      placeholder="E-posta adresiniz" 
                      className="w-full footer-input text-sm px-4 py-3 rounded-lg outline-none font-medium" 
                    />
                    <button className="footer-cta text-xs font-bold uppercase tracking-widest">
                      Abone Ol
                    </button>
                </div>
                <p className="text-xs muted mt-3 font-light">Gizlilik politikamızı kabul ederek abone olursunuz.</p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-burgundy-700 pt-8"></div>

          {/* Bottom Footer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="text-xs muted font-light">
              &copy; 2026 CROWN Lüks Moda Mağazası. Tüm hakları saklıdır.
            </div>
            <div className="text-xs muted font-light">
              <a href="#" className="footer-link">Gizlilik</a> • <a href="#" className="footer-link">Şartlar</a> • <a href="#" className="footer-link">Çerezler</a>
            </div>
            <div className="text-xs muted font-light flex justify-center md:justify-end gap-2">
              <span>Güvenli Ödeme:</span>
              <span>💳 Visa • Mastercard • AmEx</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;