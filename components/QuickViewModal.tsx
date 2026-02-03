import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { X, Star, Heart, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  
  const isLiked = isInWishlist(product.id);

  useEffect(() => {
    // Trigger enter animation after mount
    const timer = setTimeout(() => setIsVisible(true), 10);
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
      clearTimeout(timer);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false); // Trigger exit animation
    setTimeout(onClose, 300); // Wait for animation to finish before unmounting
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose} 
      />
      
      {/* Modal Content */}
      <div 
        className={`bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl relative grid grid-cols-1 md:grid-cols-2 transform transition-all duration-300 ease-out ${
            isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
        }`}
      >
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white text-gray-500 hover:text-black transition-colors shadow-sm"
        >
          <X size={24} />
        </button>

        {/* Product Image */}
        <div className="relative aspect-[3/4] md:aspect-auto md:h-full bg-gray-100">
          <img 
            src={product.image} 
            alt={product.title} 
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="p-6 md:p-10 flex flex-col justify-center">
            <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{product.brand}</span>
                    <div className="flex items-center space-x-1 text-yellow-500 text-sm bg-yellow-50 px-2 py-0.5 rounded-full">
                        <Star size={12} fill="currentColor" />
                        <span className="font-bold">{product.rating}</span>
                    </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif text-burgundy-900 mb-2">{product.title}</h2>
                <p className="text-xl font-bold text-burgundy-900">{product.price.toLocaleString('tr-TR')} {product.currency}</p>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Modern tasarım ve üstün kalite. Bu ürün gardırobunuzun vazgeçilmez bir parçası olacak. Kumaş dokusu ve dikiş detayları ile fark yaratır.
            </p>

            {/* Size Selector */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-burgundy-900 uppercase tracking-wide">Beden Seçin</span>
                    <button className="text-[10px] text-gray-400 underline hover:text-burgundy-900">Beden Tablosu</button>
                </div>
                <div className="flex flex-wrap gap-3">
                    {product.sizes.map(size => (
                        <button 
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`h-10 min-w-[40px] px-3 border text-sm font-medium transition-all duration-200 ${
                                selectedSize === size 
                                ? 'border-burgundy-900 bg-burgundy-900 text-white shadow-md transform scale-105' 
                                : 'border-gray-200 text-gray-600 hover:border-burgundy-900 hover:text-burgundy-900'
                            }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-auto">
                <button 
                    onClick={() => {
                        addToCart(product);
                        handleClose();
                    }}
                    className="flex-1 bg-burgundy-900 text-white py-4 px-6 font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-colors flex items-center justify-center gap-3 group"
                >
                    <ShoppingBag size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                    <span>Sepete Ekle</span>
                </button>
                <button 
                    onClick={() => toggleWishlist(product)}
                    className={`p-4 border transition-colors ${
                        isLiked 
                        ? 'bg-burgundy-50 border-burgundy-900 text-burgundy-900' 
                        : 'border-gray-200 text-gray-400 hover:text-burgundy-900 hover:border-burgundy-900'
                    }`}
                >
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                </button>
            </div>
            
            <Link 
                to={`/product/${product.id}`} 
                className="text-center text-xs text-gray-400 hover:text-burgundy-900 mt-6 border-b border-transparent hover:border-burgundy-900 inline-block mx-auto transition-colors"
                onClick={handleClose}
            >
                Tüm Ürün Detaylarını Gör
            </Link>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;