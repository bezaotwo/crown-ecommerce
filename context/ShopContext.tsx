import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, SearchHistoryItem } from '../types';

interface User {
  name: string;
  email: string;
}

interface ShopContextType {
  cartItems: CartItem[];
  isCartOpen: boolean;
  wishlist: Product[];
  notification: { message: string; show: boolean };
  user: User | null;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  toggleCart: (isOpen?: boolean) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  closeNotification: () => void;
  login: (email: string, name: string) => void;
  logout: () => void;
  clearCart: () => void;
  cartTotal: number;
  // Search & Cookies
  searchHistory: SearchHistoryItem[];
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  cookieConsent: 'none' | 'necessary' | 'all';
  setCookieConsent: (consent: 'none' | 'necessary' | 'all') => void;
  trackEvent: (category: string, action: string, label?: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState({ message: '', show: false });
  const [user, setUser] = useState<User | null>(null);
  
  // Search History & Cookies
  const [cookieConsent, setCookieConsent] = useState<'none' | 'necessary' | 'all'>('none');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    // Load consent and history from local storage
    const storedConsent = localStorage.getItem('cookieConsent') as 'none' | 'necessary' | 'all';
    if (storedConsent) setCookieConsent(storedConsent);

    if (storedConsent === 'all' || storedConsent === 'necessary') {
        const storedHistory = localStorage.getItem('searchHistory');
        if (storedHistory) setSearchHistory(JSON.parse(storedHistory));
    }
  }, []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    trackEvent('Ecommerce', 'Add to Cart', product.title);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleCart = (isOpen?: boolean) => {
    setIsCartOpen(prev => isOpen !== undefined ? isOpen : !prev);
  };

  const showToast = (message: string) => {
    setNotification({ message, show: true });
  };

  const closeNotification = () => {
    setNotification(prev => ({ ...prev, show: false }));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      showToast(`${product.title} favorilere eklendi.`);
      return [...prev, product];
    });
    trackEvent('Engagement', 'Wishlist', product.title);
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.id === productId);
  };

  const login = (email: string, name: string) => {
    setUser({ email, name });
    showToast(`Hoş geldiniz, ${name}`);
    trackEvent('User', 'Login', 'Success');
  };

  const logout = () => {
    setUser(null);
    showToast('Başarıyla çıkış yapıldı.');
  };

  // Search History Logic
  const addSearchHistory = (term: string) => {
    if (cookieConsent === 'none') return;
    
    setSearchHistory(prev => {
      const newHistory = [{ term, timestamp: Date.now() }, ...prev.filter(i => i.term !== term)].slice(0, 5);
      localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      return newHistory;
    });
    trackEvent('Search', 'Query', term);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };

  const handleSetCookieConsent = (consent: 'none' | 'necessary' | 'all') => {
      setCookieConsent(consent);
      localStorage.setItem('cookieConsent', consent);
      if (consent === 'none') {
          localStorage.removeItem('searchHistory');
          setSearchHistory([]);
      }
  };

  // Mock Analytics
  const trackEvent = (category: string, action: string, label?: string) => {
      console.log(`[Analytics] ${category} - ${action} ${label ? `(${label})` : ''}`);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <ShopContext.Provider value={{ 
      cartItems, 
      isCartOpen, 
      wishlist,
      notification,
      user,
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      toggleCart,
      toggleWishlist,
      isInWishlist,
      closeNotification,
      login,
      logout,
      clearCart,
      cartTotal,
      searchHistory,
      addSearchHistory,
      clearSearchHistory,
      cookieConsent,
      setCookieConsent: handleSetCookieConsent,
      trackEvent
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};