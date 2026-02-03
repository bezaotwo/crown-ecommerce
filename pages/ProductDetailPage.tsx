import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS, POPULAR_PRODUCTS, MOCK_REVIEWS } from '../constants';
import { useShop } from '../context/ShopContext';
import { Star, Heart, Minus, Plus, Share2, Send } from 'lucide-react';
import { Review } from '../types';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  
  // Find product
  const allProducts = [...MOCK_PRODUCTS, ...POPULAR_PRODUCTS, ...MOCK_PRODUCTS];
  const product = allProducts.find(p => p.id === id);
  
  // Local state for reviews
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
      window.scrollTo(0, 0);
      if (id) {
        // Load initial mock reviews for this product (or some generic ones for demo)
        const productReviews = MOCK_REVIEWS.filter(r => r.productId === id);
        // If no specific reviews match, show all for demo purposes or empty
        setReviews(productReviews.length > 0 ? productReviews : MOCK_REVIEWS.slice(0, 2));
      }
  }, [id]);

  if (!product) {
    return <div className="container mx-auto py-20 text-center">Ürün bulunamadı.</div>;
  }

  const isLiked = isInWishlist(product.id);

  const handleSubmitReview = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newComment.trim()) return;

      const review: Review = {
          id: `new-${Date.now()}`,
          productId: product.id,
          user: 'Misafir Kullanıcı',
          date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }),
          rating: newRating,
          comment: newComment
      };

      setReviews(prev => [review, ...prev]);
      setNewComment('');
      setNewRating(5);
  };

  return (
    <div className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6 font-light">
            <Link to="/" className="hover:text-burgundy-700">Anasayfa</Link>
            <span className="mx-2">/</span>
            <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-burgundy-700">{product.category}</Link>
            <span className="mx-2">/</span>
            <span className="text-burgundy-900 font-medium">{product.title}</span>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            {/* Image Section */}
            <div className="space-y-4">
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-3xl shadow-floating">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
            </div>

            {/* Info Section */}
            <div>
                <div className="flex justify-between items-start mb-2">
                     <h2 className="text-sm tracking-widest uppercase text-gray-500 font-bold">{product.brand}</h2>
                     <div className="flex items-center space-x-1 text-yellow-500">
                         <Star size={16} fill="currentColor" />
                         <span className="text-burgundy-900 font-bold text-sm ml-1">{product.rating}</span>
                         <span className="text-gray-400 text-xs">({product.reviewCount} Değerlendirme)</span>
                     </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-serif text-burgundy-900 mb-4">{product.title}</h1>
                <p className="text-2xl font-semibold text-burgundy-900 mb-8">{product.price.toLocaleString('tr-TR')} {product.currency}</p>

                <p className="text-gray-600 leading-relaxed mb-8 font-light">
                    Bu özel tasarım parça gardırobunuzun vazgeçilmezi olacak. Yüksek kaliteli materyaller kullanılarak ustalıkla üretilmiştir. Hem günlük kullanım hem de özel davetler için uygundur.
                </p>

                {/* Attributes */}
                <div className="space-y-6 mb-8">
                    {/* Colors */}
                    <div>
                        <span className="text-sm font-bold text-burgundy-900 uppercase block mb-3">Renk</span>
                        <div className="flex space-x-3">
                            {product.colors.map((color, idx) => (
                                <button key={idx} className={`w-8 h-8 rounded-full border border-gray-300 focus:ring-2 focus:ring-offset-2 focus:ring-burgundy-900 bg-gray-200`} title={color} />
                            ))}
                        </div>
                    </div>

                    {/* Sizes */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-burgundy-900 uppercase">Beden</span>
                            <button className="text-xs text-gray-500 underline">Beden Tablosu</button>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {product.sizes.map(size => (
                                <button 
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    aria-pressed={selectedSize === size}
                                    className={`size-button h-10 px-4 text-sm font-medium transition-all duration-200 ${selectedSize === size ? 'size-button--selected' : ''}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col space-y-4">
                    <div className="flex space-x-4">
                        <div className="flex items-center border border-beige-300 w-32 justify-between px-3 rounded-lg">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-maroon-900 hover:bg-beige-100 transition-colors"><Minus size={16} /></button>
                            <span className="font-medium text-maroon-900 font-serif">{quantity}</span>
                            <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-maroon-900 hover:bg-beige-100 transition-colors"><Plus size={16} /></button>
                        </div>
                        <button 
                            onClick={() => {
                                for(let i=0; i<quantity; i++) addToCart(product);
                            }}
                            className="flex-1 pill-shape text-white font-bold uppercase tracking-widest hover:shadow-floating active:scale-95 transition-all duration-700 py-4"
                            style={{
                              background: 'linear-gradient(135deg, #5D101D 0%, #74382e 100%)',
                              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 8px 24px rgba(93, 16, 29, 0.2)'
                            }}
                        >
                            Sepete Ekle
                        </button>
                    </div>
                    <div className="flex space-x-4">
                        <button 
                            onClick={() => toggleWishlist(product)}
                            className={`flex-1 flex items-center justify-center space-x-2 border-2 py-3 transition-all rounded-xl font-semibold uppercase tracking-wide text-sm ${isLiked ? 'border-maroon-900 text-maroon-900 bg-maroon-50 shadow-floating' : 'border-beige-300 text-maroon-900 hover:border-maroon-900 hover:bg-beige-100'}`}
                        >
                            <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                            <span>{isLiked ? 'Favorilerde' : 'Favorilere Ekle'}</span>
                        </button>
                        <button className="flex-1 flex items-center justify-center space-x-2 border-2 border-beige-300 py-3 text-maroon-900 hover:border-maroon-900 hover:bg-beige-100 transition-all rounded-xl font-semibold uppercase tracking-wide text-sm">
                            <Share2 size={18} />
                            <span>Paylaş</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Reviews Section */}
        <div className="max-w-4xl mx-auto border-t border-beige-200 pt-16">
            <h3 className="text-2xl font-serif text-burgundy-900 mb-8 text-center">Yorumlar ve Değerlendirmeler</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Comments List */}
                <div className="space-y-8">
                    {reviews.length === 0 ? (
                        <p className="text-gray-500 italic">Henüz yorum yapılmamış.</p>
                    ) : (
                        reviews.map(review => (
                            <div key={review.id} className="border-b border-gray-100 pb-6">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-bold text-gray-900">{review.user}</span>
                                    <span className="text-xs text-gray-400">{review.date}</span>
                                </div>
                                <div className="flex text-yellow-500 mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-300" : ""} />
                                    ))}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                            </div>
                        ))
                    )}
                </div>

                {/* Add Comment Form */}
                <div className="bg-beige-50 p-6 rounded-sm">
                    <h4 className="font-bold text-burgundy-900 mb-4">Yorum Yap</h4>
                    <form onSubmit={handleSubmitReview}>
                        <div className="mb-4">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Puanınız</label>
                            <div className="flex space-x-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button 
                                        type="button"
                                        key={star} 
                                        onClick={() => setNewRating(star)}
                                        className={`transition-transform hover:scale-110 ${star <= newRating ? 'text-yellow-500' : 'text-gray-300'}`}
                                    >
                                        <Star size={24} fill="currentColor" />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Yorumunuz</label>
                            <textarea 
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className="w-full p-3 border border-gray-300 text-sm focus:outline-none focus:border-burgundy-900 min-h-[100px]"
                                placeholder="Ürün hakkındaki düşüncelerinizi paylaşın..."
                                required
                            />
                        </div>
                        <button type="submit" className="w-full bg-burgundy-900 text-white font-bold py-3 text-sm uppercase tracking-widest hover:bg-burgundy-800 transition-colors flex items-center justify-center space-x-2">
                            <span>Gönder</span>
                            <Send size={16} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProductDetailPage;