import React from 'react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, Heart, ArrowRight } from 'lucide-react';

const WishlistPage: React.FC = () => {
  const { wishlist, addToCart, toggleWishlist } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center animate-in fade-in duration-500">
        <div className="w-20 h-20 bg-beige-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart size={40} className="text-burgundy-900/50" />
        </div>
        <h1 className="text-3xl font-serif text-burgundy-900 mb-4">Favori Listeniz Boş</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Henüz herhangi bir ürün kaydetmediniz. Koleksiyonlarımıza göz atın ve favorilerinizi daha sonra incelemek için kalp ikonuna tıklayın.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-burgundy-900 text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-colors shadow-lg"
        >
          <span>Alışverişe Başla</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in duration-500">
      <div className="text-sm text-gray-500 mb-6 font-light">
        <Link to="/" className="hover:text-burgundy-700">Anasayfa</Link>
        <span className="mx-2">/</span>
        <span className="text-burgundy-900 font-medium">Favorilerim</span>
      </div>

      <h1 className="text-3xl font-serif text-burgundy-900 mb-2">Favorilerim</h1>
      <p className="text-gray-500 mb-10">{wishlist.length} ürün kaydedildi</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlist.map((product) => (
          <div key={product.id} className="group flex flex-col bg-white border border-transparent hover:border-beige-200 hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
              <Link to={`/product/${product.id}`}>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <button 
                onClick={() => toggleWishlist(product)}
                className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors shadow-sm"
                title="Favorilerden Kaldır"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <div className="p-4 flex flex-col flex-1">
              <div className="mb-2">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{product.brand}</p>
                <Link to={`/product/${product.id}`} className="font-serif text-lg text-burgundy-900 hover:text-burgundy-700 line-clamp-1 block">
                  {product.title}
                </Link>
              </div>
              
              <p className="font-bold text-gray-900 mb-4">{product.price.toLocaleString('tr-TR')} {product.currency}</p>
              
              <button 
                onClick={() => addToCart(product)}
                className="mt-auto w-full bg-beige-100 text-burgundy-900 py-3 text-xs font-bold uppercase tracking-widest hover:bg-burgundy-900 hover:text-white transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                <span>Sepete Ekle</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;