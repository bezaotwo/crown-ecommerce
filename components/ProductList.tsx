import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import QuickViewModal from './QuickViewModal';

interface ProductListProps {
  title: string;
  products: Product[];
  linkTo?: string;
}

const ProductList: React.FC<ProductListProps> = ({ title, products, linkTo = "/products" }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section className="py-16 md:py-24 bg-beige-50 matte-paper border-t border-beige-200">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header - Editorial style */}
        <div className="mb-16 md:mb-20">
          <h3 className="text-4xl md:text-5xl font-serif text-maroon-900 font-semibold mb-4 tracking-tight">
            {title}
          </h3>
          <p className="text-beige-600 text-sm tracking-[0.2em] uppercase font-light mb-8">
            Handpicked Collection
          </p>
          <Link 
            to={linkTo} 
            className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-maroon-900 hover:text-maroon-700 transition-all duration-500 gap-2 group"
          >
            <span className="pb-1 border-b-2 border-maroon-900 group-hover:border-maroon-700">Tümünü Gör</span>
            <span className="text-lg group-hover:translate-x-2 transition-transform duration-500">→</span>
          </Link>
        </div>
        
        {/* Editorial Grid Layout */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10 auto-rows-max">
            {products.map((product, index) => {
              const isLiked = isInWishlist(product.id);
              return (
                <Link key={product.id} to={`/product/${product.id}`} className="group block h-full">
                  {/* Floating Gallery Card */}
                  <div className="floating-card bg-white rounded-3xl overflow-hidden h-full flex flex-col">
                    
                    {/* Product Image - Pill Container */}
                    <div className="relative w-full aspect-[3/4] overflow-hidden bg-beige-100 rounded-t-3xl">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        loading="lazy"
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      />
                      
                      {/* Soft gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Quick View Button - Pill shaped */}
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="absolute top-4 left-4 p-3 pill-shape bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 transition-all duration-500 hover:shadow-floating z-10"
                        title="Hızlı Bakış"
                      >
                        <Eye size={18} className="stroke-[2.5]" />
                      </button>

                      {/* Wishlist Button - Pill shaped */}
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleWishlist(product);
                        }}
                        className={`absolute top-4 right-4 p-3 pill-shape transition-all duration-500 z-10 ${
                          isLiked 
                            ? 'bg-maroon-900 text-beige-50 shadow-floating' 
                            : 'bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95'
                        }`}
                      >
                        <Heart size={18} fill={isLiked ? "currentColor" : "none"} className="stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Product Data Section */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                      {/* Product Meta Info */}
                      <div className="space-y-4 mb-6">
                        <p className="text-xs text-beige-600 uppercase tracking-[0.2em] font-light">
                          {product.category}
                        </p>
                        <h4 className="font-serif font-semibold text-lg md:text-xl text-maroon-900 group-hover:text-maroon-700 transition-colors duration-500 line-clamp-2">
                          {product.title}
                        </h4>
                        <p className="text-sm text-beige-600 font-light line-clamp-1">
                          Premium Quality
                        </p>
                      </div>

                      {/* Price & Rating */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-end">
                          <span className="text-xl md:text-2xl font-serif font-semibold text-maroon-900">
                            {product.price.toLocaleString('tr-TR')} {product.currency}
                          </span>
                          <div className="flex items-center space-x-1 opacity-70">
                            <span className="text-xs text-beige-600 font-light">{product.rating}</span>
                            <span className="text-xs text-maroon-900">★</span>
                          </div>
                        </div>

                        {/* Add to Cart Button - Pill shaped with chrome gradient */}
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                          }}
                          className="w-full pill-shape py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-700 hover:scale-105 active:scale-95 group/btn"
                          style={{
                            background: 'linear-gradient(135deg, #5D101D 0%, #74382e 100%)',
                            color: '#FDFBF7',
                            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 8px 24px rgba(93, 16, 29, 0.2)'
                          }}
                        >
                          <span className="transition-all duration-500 group-hover/btn:tracking-widest">Sepete Ekle</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </section>
  );
};

export default ProductList;