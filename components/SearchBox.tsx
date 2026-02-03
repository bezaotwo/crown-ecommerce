import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, TrendingUp, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

// Mock Popular Searches based on e-commerce trends
const POPULAR_SEARCHES = [
    'Yazlık Elbise',
    'Deri Çanta',
    'Sneaker',
    'Güneş Gözlüğü',
    'Altın Kolye',
    'Kot Ceket'
];

const SearchBox: React.FC = () => {
    const navigate = useNavigate();
    const { searchHistory, addSearchHistory, clearSearchHistory, cookieConsent } = useShop();
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [suggestions, setSuggestions] = useState<Product[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto-Suggestion Logic
    useEffect(() => {
        if (query.trim().length > 1) {
            const results = MOCK_PRODUCTS.filter(p => 
                p.title.toLowerCase().includes(query.toLowerCase()) || 
                p.category.toLowerCase().includes(query.toLowerCase()) ||
                p.brand.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5);
            setSuggestions(results);
        } else {
            setSuggestions([]);
        }
    }, [query]);

    // Handle Click Outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (term: string) => {
        if (!term.trim()) return;
        addSearchHistory(term);
        setIsFocused(false);
        setQuery(''); // Optional: clear or keep query
        navigate(`/search?q=${encodeURIComponent(term)}`);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch(query);
        }
    };

    return (
        <div ref={containerRef} className="w-full relative">
            {/* Input Field */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="Ürün, marka veya kategori ara"
                    value={query}
                    onFocus={() => setIsFocused(true)}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full py-2.5 pl-4 pr-10 bg-white border border-beige-300 rounded-full text-sm focus:outline-none focus:border-burgundy-700 focus:ring-1 focus:ring-burgundy-700 placeholder-gray-400 font-light transition-all shadow-sm"
                />
                <button 
                    onClick={() => handleSearch(query)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy-800 hover:text-burgundy-600"
                >
                    <Search className="w-4 h-4" />
                </button>
            </div>

            {/* Smart Dropdown */}
            {isFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-beige-200 overflow-hidden z-[60] animate-in fade-in zoom-in-95 duration-200">
                    
                    {/* 1. Product Suggestions (High Priority) */}
                    {suggestions.length > 0 && (
                        <div className="py-2">
                            <h5 className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50/50">Öneriler</h5>
                            <ul>
                                {suggestions.map(product => (
                                    <li key={product.id}>
                                        <button 
                                            onClick={() => {
                                                navigate(`/product/${product.id}`);
                                                setIsFocused(false);
                                            }}
                                            className="w-full text-left px-4 py-3 hover:bg-beige-50 flex items-center gap-3 transition-colors group"
                                        >
                                            <div className="w-10 h-10 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                                                <img src={product.image} alt={product.title} loading="lazy" className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-800 group-hover:text-burgundy-900">{product.title}</p>
                                                <p className="text-xs text-gray-500">{product.category}</p>
                                            </div>
                                            <span className="text-xs font-bold text-burgundy-900">{product.price} TL</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* 2. Search History (If no direct input matches or mixed) */}
                    {searchHistory.length > 0 && query.length < 2 && (
                        <div className="py-2 border-t border-gray-100">
                             <div className="flex justify-between items-center px-4 py-2 bg-gray-50/50">
                                <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Son Aramalar</h5>
                                <button onClick={clearSearchHistory} className="text-[10px] text-red-500 hover:underline">Temizle</button>
                             </div>
                             <ul>
                                 {searchHistory.map((item, idx) => (
                                     <li key={idx}>
                                         <button 
                                            onClick={() => handleSearch(item.term)}
                                            className="w-full text-left px-4 py-2.5 hover:bg-beige-50 flex items-center gap-3 text-gray-600 hover:text-burgundy-900"
                                         >
                                             <Clock size={14} className="text-gray-400" />
                                             <span className="text-sm">{item.term}</span>
                                         </button>
                                     </li>
                                 ))}
                             </ul>
                        </div>
                    )}

                    {/* 3. Popular Searches (Fallback) */}
                    {query.length < 2 && (
                        <div className="py-2 border-t border-gray-100">
                             <h5 className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50/50 flex items-center gap-2">
                                <TrendingUp size={12} />
                                Popüler Aramalar
                             </h5>
                             <div className="px-4 py-2 flex flex-wrap gap-2">
                                 {POPULAR_SEARCHES.map(term => (
                                     <button
                                        key={term}
                                        onClick={() => handleSearch(term)}
                                        className="px-3 py-1.5 bg-beige-50 border border-beige-200 rounded-full text-xs text-gray-600 hover:border-burgundy-900 hover:text-burgundy-900 transition-colors"
                                     >
                                        {term}
                                     </button>
                                 ))}
                             </div>
                        </div>
                    )}
                    
                    {/* View All Results Button */}
                    {query.length > 1 && (
                        <button 
                            onClick={() => handleSearch(query)}
                            className="w-full p-3 bg-burgundy-50 text-burgundy-900 text-xs font-bold uppercase tracking-widest hover:bg-burgundy-100 transition-colors flex items-center justify-center gap-2 border-t border-burgundy-100"
                        >
                            <span>"{query}" için tüm sonuçları gör</span>
                            <ChevronRight size={14} />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBox;