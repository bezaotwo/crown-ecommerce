import React, { useState } from 'react';
import Hero from '../components/Hero';
import ProductList from '../components/ProductList';
import QuickViewModal from '../components/QuickViewModal';
import { MOCK_PRODUCTS, POPULAR_PRODUCTS, CATEGORY_CARDS, FEATURED_BRANDS } from '../constants';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const Home: React.FC = () => {
  const { toggleWishlist, isInWishlist } = useShop();
  const [quickViewProduct, setQuickViewProduct] = useState<typeof MOCK_PRODUCTS[0] | null>(null);
  
  // Limit to first 4 products for "Sizin için seçtiklerimiz"
  const pickedForYouProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      
      {/* Section 1: Selected For You - Limited to 4 items */}
      <section className="py-16 md:py-24 bg-beige-50 matte-paper border-t border-beige-200">
        <div className="container mx-auto px-4 md:px-8">
          {/* Section Header - Editorial style */}
          <div className="mb-16 md:mb-20">
            <h3 className="text-4xl md:text-5xl font-serif text-maroon-900 font-semibold mb-4 tracking-tight">
              Sizin İçin Seçtiklerimiz
            </h3>
            <p className="text-beige-600 text-sm tracking-[0.2em] uppercase font-light mb-8">
              Curated Collection
            </p>
          </div>
          
          {/* 4-Item Grid with elegant spacing */}
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {pickedForYouProducts.map((product) => {
                const isLiked = isInWishlist(product.id);
                return (
                  <div key={product.id} className="group block h-full">
                    {/* Floating Gallery Card */}
                    <div className="floating-card bg-white rounded-3xl overflow-hidden h-full flex flex-col">
                      
                      {/* Product Image - Rounded container */}
                      <div className="relative w-full aspect-[3/4] overflow-hidden bg-beige-100 rounded-t-3xl">
                        {/* Link covers the full image area for direct navigation */}
                        <Link to={`/product/${product.id}`} className="absolute inset-0 z-0" aria-label={`View details for ${product.title}`}>
                          <img 
                            src={product.image} 
                            alt={product.title} 
                            loading="lazy"
                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                          />
                        </Link>
                        
                        {/* Soft gradient overlay (non-interactive to allow link clicks) */}
                        <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        
                        {/* QUICK VIEW BUTTON - stopPropagation so it doesn't trigger link navigation */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}
                          className="absolute top-4 left-4 p-3 pill-shape bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 transition-all duration-500 hover:shadow-floating z-10"
                          title="Quick View"
                          aria-label="Quick view product"
                        >
                          <Eye size={18} className="stroke-[2.5]" />
                        </button>

                        {/* WISHLIST BUTTON - stopPropagation as well */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                          className={`absolute top-4 right-4 p-3 pill-shape transition-all duration-500 z-10 ${
                            isLiked 
                              ? 'bg-maroon-900 text-beige-50 shadow-floating' 
                              : 'bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95'
                          }`}
                          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                        >
                          <Heart size={18} fill={isLiked ? "currentColor" : "none"} className="stroke-[2.5]" />
                        </button>
                      </div>

                      {/* Product Data Section */}
                      <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                        <Link to={`/product/${product.id}`} className="space-y-4 mb-6 hover:opacity-80 transition-opacity">
                          <p className="text-xs text-beige-600 uppercase tracking-[0.2em] font-light">
                            {product.category}
                          </p>
                          <h4 className="font-serif font-semibold text-lg md:text-xl text-maroon-900 group-hover:text-maroon-700 transition-colors duration-500 line-clamp-2">
                            {product.title}
                          </h4>
                        </Link>

                        <Link to={`/product/${product.id}`} className="space-y-4">
                          <span className="text-xl md:text-2xl font-serif font-semibold text-maroon-900">
                            {product.price.toLocaleString('tr-TR')} {product.currency}
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Most Liked */}
      <ProductList 
        title="En Çok Sevilenler" 
        products={POPULAR_PRODUCTS} 
      />

      {/* Collections Section with Pill-Shapes and Fixed Hover */}
      <section className="py-16 md:py-24 bg-beige-50 matte-paper border-t border-beige-200">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 md:mb-20">
            <h3 className="text-4xl md:text-5xl font-serif text-maroon-900 font-semibold mb-4 tracking-tight">
              Koleksiyonları Keşfet
            </h3>
            <p className="text-beige-600 text-sm tracking-[0.2em] uppercase font-light">
              Discover Our Collections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {CATEGORY_CARDS.map((cat) => (
              <Link 
                to={cat.path} 
                key={cat.id} 
                className="group block relative overflow-hidden h-[400px] md:h-[500px] shadow-floating rounded-3xl transition-all duration-600 hover:shadow-floating-lg"
              >
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                />
                {/* Overlay - Fixed for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/40 via-maroon-900/10 to-transparent group-hover:from-maroon-900/50 group-hover:via-maroon-900/20 transition-all duration-500" />
                
                {/* Button with Pill Shape and High Contrast */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="inline-block px-8 py-4 bg-gradient-velvet-maroon text-beige-50 font-serif text-2xl font-bold tracking-[0.1em] uppercase border-2 border-beige-50/30 pill-shape shadow-lg transition-all duration-500 group-hover:scale-105 group-hover:shadow-floating-lg">
                    {cat.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands Section with Pill-Shapes */}
      <section className="py-20 bg-white border-t border-beige-200">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 md:mb-20">
            <h3 className="text-4xl md:text-5xl font-serif text-maroon-900 font-semibold mb-4 tracking-tight">
              ÖNE ÇIKAN MARKALAR
            </h3>
            <p className="text-beige-600 text-sm tracking-[0.2em] uppercase font-light">
              Featured Luxury Brands
            </p>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
              {FEATURED_BRANDS.map((brand) => (
                <Link 
                  key={brand.id}
                  to={`/brand/${brand.id}`}
                  className="group cursor-pointer"
                >
                  <div className="bg-beige-50 p-6 rounded-3xl shadow-floating hover:shadow-floating-lg transition-all duration-600 h-full flex flex-col">
                    <div className="overflow-hidden aspect-[3/4] mb-6 relative rounded-2xl">
                      <img 
                        src={brand.image} 
                        alt={brand.name} 
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                      />
                      {/* Overlay with pill-shaped button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-maroon-900/30 duration-300">
                        <span className="bg-beige-50 text-maroon-900 px-6 py-3 text-xs font-bold uppercase tracking-wider pill-shape transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                          Koleksiyonu Gör
                        </span>
                      </div>
                    </div>
                    <h4 className="text-center font-serif font-bold text-lg text-maroon-900 tracking-widest border-t-2 border-chrome-100 pt-4 group-hover:text-maroon-700 transition-colors duration-500">
                      {brand.name}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}
    </div>
  );
};

export default Home;