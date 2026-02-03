import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Cookie, X } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const { cookieConsent, setCookieConsent } = useShop();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show if consent hasn't been set yet (default is 'none' in context, but we check if user actually interacted)
    const stored = localStorage.getItem('cookieConsent');
    if (!stored) {
        setIsVisible(true);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-burgundy-900 shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-[100] p-6 animate-in slide-in-from-bottom-full duration-500">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center gap-6">
        <div className="flex items-start gap-4 flex-1">
            <div className="p-3 bg-beige-100 rounded-full text-burgundy-900 hidden md:block">
                <Cookie size={24} />
            </div>
            <div>
                <h4 className="font-serif font-bold text-burgundy-900 text-lg mb-2">Çerez Tercihleri</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                    Size daha iyi bir alışveriş deneyimi sunmak, arama geçmişinizi hatırlamak ve kişiselleştirilmiş içerik göstermek için çerezleri kullanıyoruz.
                </p>
            </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             <button 
                onClick={() => {
                    setCookieConsent('necessary');
                    setIsVisible(false);
                }}
                className="px-6 py-3 border border-gray-300 text-gray-600 text-xs font-bold uppercase tracking-widest hover:border-burgundy-900 hover:text-burgundy-900 transition-colors whitespace-nowrap"
            >
                Sadece Gerekli
            </button>
            <button 
                onClick={() => {
                    setCookieConsent('all');
                    setIsVisible(false);
                }}
                className="px-6 py-3 bg-burgundy-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-colors whitespace-nowrap"
            >
                Tümünü Kabul Et
            </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;