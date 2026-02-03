import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, cartTotal } = useShop();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={() => toggleCart(false)}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-5 border-b border-beige-200 flex items-center justify-between bg-beige-50">
          <h2 className="font-serif text-2xl text-burgundy-900 font-bold">Sepetim ({cartItems.length})</h2>
          <button onClick={() => toggleCart(false)} className="text-gray-500 hover:text-burgundy-900 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
              <p className="text-lg">Sepetiniz şu anda boş.</p>
              <button 
                onClick={() => toggleCart(false)}
                className="mt-4 text-burgundy-900 font-bold underline hover:no-underline"
              >
                Alışverişe Başla
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-24 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                  <img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-burgundy-900 font-medium">{item.title}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 rounded-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-50 text-gray-600"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-50 text-gray-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="font-bold text-burgundy-900">
                      {(item.price * item.quantity).toLocaleString('tr-TR')} {item.currency}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-5 border-t border-beige-200 bg-beige-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Ara Toplam</span>
              <span className="font-bold text-xl text-burgundy-900">{cartTotal.toLocaleString('tr-TR')} TL</span>
            </div>
            <button 
              onClick={() => {
                toggleCart(false);
                navigate('/checkout');
              }}
              className="w-full bg-[#800000] text-white rounded-full pill-shape py-3.5 font-bold uppercase tracking-widest hover:bg-[#660000] transition-colors shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
            >
              Sepeti Onayla
            </button>
            <p className="text-center text-xs text-gray-500 mt-3">Kargo ve vergiler ödeme adımında hesaplanır.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;