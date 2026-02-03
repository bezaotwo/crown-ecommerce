import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { MOCK_PRODUCTS, POPULAR_PRODUCTS, CATEGORY_FILTER_CONFIG } from '../constants';
import { Heart, Filter, Star, X, Check, ArrowUpDown, ChevronDown } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product } from '../types';

const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = useState<string>('relevance');

  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('q')?.toLowerCase() || '';
  const subCategoryQuery = queryParams.get('sub')?.toLowerCase();

  // 1. Ürün Havuzunu ve Maksimum Fiyatı EN BAŞTA Hesapla
  const allProducts = useMemo(() => [...MOCK_PRODUCTS, ...POPULAR_PRODUCTS], []);
  
  // Varsayılan tavan fiyatı listedeki en pahalı ürüne göre belirle (Yoksa 1.000.000 TL yap)
  const absoluteMaxPrice = useMemo(() => {
    const max = Math.max(...allProducts.map(p => p.price));
    return isFinite(max) ? max : 1000000;
  }, [allProducts]);

  // 2. State'i hesaplanan bu fiyatla başlat (Kritik Düzeltme Burası)
  const [maxPrice, setMaxPrice] = useState<number>(absoluteMaxPrice);

  // Kategori değiştiğinde fiyat filtresini tekrar en tepeye çek
  useEffect(() => {
    setActiveFilters({});
    setMaxPrice(absoluteMaxPrice); 
    setSortBy('relevance');
  }, [id, searchQuery, subCategoryQuery, absoluteMaxPrice]);

  const currentCategoryKey = useMemo(() => {
    if (id && CATEGORY_FILTER_CONFIG[id.toLowerCase()]) return id.toLowerCase();
    if (location.pathname.includes('shoes')) return 'shoes';
    if (location.pathname.includes('bags')) return 'bags';
    if (location.pathname.includes('jewelry')) return 'jewelry';
    if (location.pathname.includes('beauty')) return 'beauty';
    return 'default';
  }, [id, location.pathname]);

  const activeFilterConfig = CATEGORY_FILTER_CONFIG[currentCategoryKey] || CATEGORY_FILTER_CONFIG['default'];

  // --- FİLTRELEME MANTIĞI ---
  const filteredProducts = useMemo(() => {
    let result = allProducts;
    const term = id ? id.toLowerCase() : '';

    // A. Ana Kategori Filtrelemesi
    if (term && term !== 'search' && term !== 'products') {
        
        if (term === 'kids') {
            result = result.filter(p => {
                const excludedKeywords = ['anti-aging', 'serum', 'saç bakım', 'mum', 'scrub', 'sırt çantası', 'bel çantası'];
                if (p.gender === 'unisex') {
                     const titleLower = p.title.toLowerCase();
                     if (excludedKeywords.some(k => titleLower.includes(k))) return false;
                }
                return p.gender === 'kids' || p.gender === 'unisex';
            });
        }
        else if (['women', 'men'].includes(term)) {
             result = result.filter(p => p.gender === term || p.gender === 'unisex');
        } 
        else if (term === 'shoes') {
            const shoeKeywords = ['ayakkabı', 'sneaker', 'bot', 'çizme', 'loafer', 'topuklu', 'sandalet', 'babet'];
            result = result.filter(p => 
                p.category.toLowerCase() === 'shoes' || 
                shoeKeywords.some(keyword => p.title.toLowerCase().includes(keyword))
            );
        }
        else {
            result = result.filter(p => p.category.toLowerCase() === term);
        }
    }

    // B. Alt Kategori (SubCategory) - AKILLI EŞLEŞTİRME
    if (subCategoryQuery) {
        const safeQuery = decodeURIComponent(subCategoryQuery).toLowerCase();
        result = result.filter(p => {
            const t = p.title.toLowerCase();
            const c = p.category.toLowerCase();

            if (safeQuery === 'elbiseler') return t.includes('elbise');
            if (safeQuery === 'tişörtler' || safeQuery === 'tişört') return t.includes('tişört');
            if (safeQuery === 'pantolonlar') return t.includes('pantolon') || t.includes('jean'); 
            if (safeQuery === 'ceketler') return t.includes('ceket') || t.includes('blazer'); 
            if (safeQuery === 'etekler') return t.includes('etek');
            
            if (safeQuery === 'takım elbise') return t.includes('takım') || t.includes('smokin'); 
            if (safeQuery === 'gömlek') return t.includes('gömlek');
            
            if (safeQuery === 'çantalar' || safeQuery === 'omuz çantaları') return c === 'bags' || t.includes('çanta');
            if (safeQuery === 'sırt çantaları') return t.includes('sırt çantası'); 
            if (safeQuery === 'cüzdanlar') return t.includes('cüzdan');
            if (safeQuery === 'kemerler') return t.includes('kemer');
            if (safeQuery === 'saatler') return t.includes('saat');
            
            if (['mücevher', 'takı'].includes(safeQuery)) return c === 'jewelry';

            if (safeQuery === 'ayakkabı' || safeQuery === 'klasik') return c === 'shoes' || t.includes('ayakkabı') || t.includes('loafer');
            if (safeQuery === 'topuklu') return (p.attributes?.heelHeight === 'Yüksek') || t.includes('topuklu');
            if (safeQuery === 'spor ayakkabı' || safeQuery === 'spor ayakkabılar') return t.includes('sneaker') || t.includes('spor');
            if (safeQuery.includes('bot')) return t.includes('bot') || t.includes('çizme');
            if (safeQuery === 'sandalet') return t.includes('sandalet');

            return t.includes(safeQuery) || c.includes(safeQuery) || Object.values(p.attributes || {}).some(v => (v as string).toLowerCase().includes(safeQuery));
        });
    }

    // C. Arama Kutusu
    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery) || 
        p.category.toLowerCase().includes(searchQuery) ||
        p.brand.toLowerCase().includes(searchQuery)
      );
    }

    // D. Fiyat Filtresi (Düzeltildi)
    result = result.filter(p => p.price <= maxPrice);

    // E. Diğer Filtreler
    Object.keys(activeFilters).forEach(filterKey => {
        const selectedValues = activeFilters[filterKey];
        if (selectedValues.length === 0) return;

        result = result.filter(product => {
            let productValue: any;
            if (filterKey === 'brand') productValue = product.brand;
            else if (filterKey === 'colors') productValue = product.colors;
            else if (filterKey === 'sizes') productValue = product.sizes;
            else if (product.attributes && product.attributes[filterKey]) productValue = product.attributes[filterKey];

            if (Array.isArray(productValue)) return productValue.some(v => selectedValues.includes(v));
            else if (typeof productValue === 'string') return selectedValues.includes(productValue);
            return false;
        });
    });

    // F. Sıralama
    return result.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
    });

  }, [allProducts, id, searchQuery, subCategoryQuery, maxPrice, sortBy, activeFilters]);

  // --- SIDEBAR SEÇENEKLERİ ---
  const availableFilterOptions = useMemo(() => {
     let contextProducts = allProducts;
     const term = id ? id.toLowerCase() : '';
     
     if (term && term !== 'search' && term !== 'products') {
        if (['women', 'men', 'kids'].includes(term)) {
            if (term === 'kids') {
                const excludedKeywords = ['anti-aging', 'serum', 'saç bakım', 'mum', 'scrub', 'sırt çantası', 'bel çantası'];
                contextProducts = contextProducts.filter(p => 
                   (p.gender === 'kids') || 
                   (p.gender === 'unisex' && !excludedKeywords.some(k => p.title.toLowerCase().includes(k)))
                );
            } else {
                contextProducts = contextProducts.filter(p => p.gender === term || p.gender === 'unisex');
            }
        } else {
            contextProducts = contextProducts.filter(p => p.category.toLowerCase() === term);
        }
     }

     const options: Record<string, string[]> = {};
     activeFilterConfig.forEach(config => {
         const uniqueValues = new Set<string>();
         contextProducts.forEach(p => {
             let val: any;
             if (config.key === 'brand') val = p.brand;
             else if (config.key === 'colors') val = p.colors;
             else if (config.key === 'sizes') val = p.sizes;
             else if (p.attributes) val = p.attributes[config.key];

             if (Array.isArray(val)) val.forEach((v: string) => uniqueValues.add(v));
             else if (val) uniqueValues.add(val);
         });
         options[config.key] = Array.from(uniqueValues).sort();
     });
     return options;
  }, [allProducts, id, activeFilterConfig]);

  const toggleFilter = (key: string, value: string) => {
      setActiveFilters(prev => {
          const current = prev[key] || [];
          const updated = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
          if (updated.length === 0) { const { [key]: _, ...rest } = prev; return rest; }
          return { ...prev, [key]: updated };
      });
  };

  const clearAllFilters = () => { setActiveFilters({}); setMaxPrice(absoluteMaxPrice); };
  
  const getPageTitle = () => {
    if (searchQuery) return `"${searchQuery}" için sonuçlar`;
    if (subCategoryQuery) return decodeURIComponent(subCategoryQuery).charAt(0).toUpperCase() + decodeURIComponent(subCategoryQuery).slice(1);
    if (id === 'women') return 'Kadın Koleksiyonu';
    if (id === 'men') return 'Erkek Koleksiyonu';
    if (id === 'kids') return 'Çocuk Koleksiyonu';
    if (id === 'bags') return 'Çantalar';
    if (id === 'shoes') return 'Ayakkabılar';
    if (id === 'jewelry') return 'Mücevherler';
    if (id === 'beauty') return 'Güzellik & Kozmetik';
    if (id) return id.charAt(0).toUpperCase() + id.slice(1);
    return 'Koleksiyon';
  };

  const pageTitle = getPageTitle();

  return (
    <div className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
      <div className="text-sm text-gray-500 mb-6 font-light">
        <Link to="/" className="hover:text-burgundy-700">Anasayfa</Link>
        <span className="mx-2">/</span>
        {id && ['women', 'men', 'kids'].includes(id) ? (
            <span className="text-burgundy-900 font-medium">{id === 'women' ? 'Kadın' : id === 'men' ? 'Erkek' : 'Çocuk'}</span>
        ) : (
            <span className="text-burgundy-900 font-medium">{pageTitle}</span>
        )}
        {subCategoryQuery && <><span className="mx-2">/</span><span className="text-burgundy-900 font-medium">{decodeURIComponent(subCategoryQuery)}</span></>}
      </div>

      <div className="flex flex-col md:flex-row md:space-x-8">
          <div className="md:hidden mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-serif text-burgundy-900">{subCategoryQuery ? decodeURIComponent(subCategoryQuery) : pageTitle}</h1>
              <button onClick={() => setIsFilterOpen(true)} className="flex items-center space-x-2 text-burgundy-900 font-medium border border-burgundy-200 px-3 py-2 text-sm hover:bg-burgundy-50">
                <Filter size={16} /> <span>Filtrele</span>
              </button>
          </div>

          <aside className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 md:relative md:transform-none md:w-64 md:block md:z-0 ${isFilterOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} shadow-2xl md:shadow-none`}>
             <div className="flex flex-col h-full">
                 <div className="flex justify-between items-center p-6 border-b border-gray-100 md:hidden">
                     <span className="text-xl font-serif font-bold text-burgundy-900">Filtreler</span>
                     <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
                 </div>
                 <div className="p-6 md:p-0 overflow-y-auto flex-1 custom-scrollbar">
                     {activeFilterConfig.map((filter) => {
                         const options = availableFilterOptions[filter.key] || [];
                         if (options.length === 0) return null;
                         const isOpen = filter.key === 'brand' || filter.key === 'colors' || filter.key === 'sizes';
                         return (
                             <div key={filter.key} className="mb-6 border-b border-beige-200 pb-6 last:border-0">
                                 <details className="group" open={isOpen}>
                                     <summary className="flex justify-between items-center font-bold text-burgundy-900 text-sm tracking-widest uppercase cursor-pointer list-none mb-3">
                                         <span>{filter.label}</span>
                                         <span className="transition group-open:rotate-180"><ChevronDown size={16}/></span>
                                     </summary>
                                     <div className={`mt-2 ${filter.type === 'color' ? 'flex flex-wrap gap-2' : 'space-y-2'}`}>
                                         {options.map(option => {
                                             const isSelected = activeFilters[filter.key]?.includes(option);
                                             if (filter.type === 'color') {
                                                 const colorMap: {[key: string]: string} = { 'Siyah': 'bg-black', 'Beyaz': 'bg-white border-gray-200', 'Kırmızı': 'bg-red-600', 'Bej': 'bg-[#F5F1E8]', 'Mavi': 'bg-blue-600', 'Yeşil': 'bg-green-700', 'Kahverengi': 'bg-[#8B4513]', 'Gri': 'bg-gray-500', 'Altın': 'bg-yellow-400', 'Gümüş': 'bg-gray-300', 'Sarı': 'bg-yellow-400', 'Pembe': 'bg-pink-400', 'Lacivert': 'bg-blue-900', 'Bordo': 'bg-red-900', 'Leopar': 'bg-yellow-700', 'İnci': 'bg-gray-100' };
                                                 return (
                                                     <button key={option} onClick={() => toggleFilter(filter.key, option)} title={option} className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${colorMap[option] || 'bg-gray-200'} ${isSelected ? 'border-burgundy-900 scale-110' : 'border-transparent hover:scale-105'}`}>
                                                         {isSelected && <Check size={12} className={['Beyaz', 'Bej', 'Sarı', 'İnci'].includes(option) ? 'text-black' : 'text-white'} />}
                                                     </button>
                                                 );
                                             }
                                             return (
                                                 <label key={option} className="flex items-center space-x-3 cursor-pointer group/item hover:bg-gray-50 p-1 rounded-sm -ml-1">
                                                     <div className={`w-4 h-4 border flex items-center justify-center transition-colors rounded-[2px] ${isSelected ? 'bg-burgundy-900 border-burgundy-900' : 'border-gray-300 group-hover/item:border-burgundy-900'}`}>
                                                         {isSelected && <Check size={10} className="text-white" />}
                                                     </div>
                                                     <input type="checkbox" className="hidden" checked={!!isSelected} onChange={() => toggleFilter(filter.key, option)} />
                                                     <span className={`text-sm ${isSelected ? 'text-burgundy-900 font-semibold' : 'text-gray-600'}`}>{option}</span>
                                                 </label>
                                             );
                                         })}
                                     </div>
                                 </details>
                             </div>
                         );
                     })}
                 </div>
                 <div className="p-4 border-t border-gray-100 md:hidden bg-white">
                    <button onClick={() => setIsFilterOpen(false)} className="w-full bg-burgundy-900 text-white py-3 font-bold uppercase tracking-widest shadow-lg">Sonuçları Gör ({filteredProducts.length})</button>
                 </div>
             </div>
          </aside>

          <div className="flex-1">
              <div className="hidden md:flex justify-between items-center mb-6 pb-4 border-b border-beige-200">
                <div>
                    <h1 className="text-3xl font-serif text-burgundy-900 mb-1">{subCategoryQuery ? decodeURIComponent(subCategoryQuery) : pageTitle}</h1>
                    <p className="text-gray-500 text-xs font-light tracking-wide">{filteredProducts.length} ürün listelendi</p>
                </div>
                 <div className="flex items-center gap-6">
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(activeFilters).map(([key, values]) => (
                            (values as string[]).map(val => (
                                <button key={`${key}-${val}`} onClick={() => toggleFilter(key, val)} className="flex items-center gap-1 text-[10px] bg-beige-100 text-burgundy-900 px-2 py-1 rounded-full hover:bg-red-100 transition-colors uppercase font-bold">
                                    {val} <X size={10} />
                                </button>
                            ))
                        ))}
                        {(Object.keys(activeFilters).length > 0 || maxPrice < absoluteMaxPrice) && (
                            <button onClick={clearAllFilters} className="text-xs text-red-500 hover:text-red-700 underline font-medium">Temizle</button>
                        )}
                    </div>
                    <div className="h-6 w-px bg-gray-200 mx-2"></div>
                    <div className="relative group">
                         <div className="flex items-center gap-2 cursor-pointer">
                            <span className="text-xs text-gray-500 uppercase font-bold">Sırala</span>
                            <div className="relative">
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none bg-transparent font-bold text-burgundy-900 text-sm focus:outline-none cursor-pointer pr-6 py-1">
                                    <option value="relevance">Önerilen</option>
                                    <option value="price-asc">Fiyat: Artan</option>
                                    <option value="price-desc">Fiyat: Azalan</option>
                                    <option value="rating">Değerlendirme</option>
                                </select>
                                <ArrowUpDown size={12} className="absolute right-0 top-1/2 -translate-y-1/2 text-burgundy-900 pointer-events-none" />
                            </div>
                         </div>
                    </div>
                 </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {filteredProducts.map((product, index) => {
                    const isLiked = isInWishlist(product.id);
                    return (
                     <Link to={`/product/${product.id}`} key={`${product.id}-${index}`} className="group cursor-pointer">
                       <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100 mb-4 rounded-3xl shadow-floating">
                         <img src={product.image} alt={product.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                         <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); }} className={`absolute top-3 right-3 p-2 pill-shape transition-all duration-300 ${isLiked ? 'bg-maroon-900 text-white opacity-100' : 'bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:bg-white hover:text-red-600'}`}>
                           <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                         </button>
                         <div className="absolute inset-x-0 bottom-0 bg-beige-50/95 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center items-center shadow-lg">
                              <button onClick={(e) => { e.preventDefault(); addToCart(product); }} className="text-maroon-900 text-xs font-bold uppercase tracking-widest hover:text-maroon-700 transition-colors">Sepete Ekle</button>
                          </div>
                       </div>
                       <div className="text-center md:text-left">
                           <div className="flex justify-between items-start mb-1">
                                <p className="text-xs text-gray-400 uppercase tracking-wide">{product.brand}</p>
                                <div className="flex items-center space-x-1">
                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                    <span className="text-xs font-medium text-gray-600">{product.rating}</span>
                                </div>
                           </div>
                           <h4 className="font-serif text-lg text-gray-900 group-hover:text-maroon-800 transition-colors line-clamp-1">{product.title}</h4>
                           <p className="font-semibold text-maroon-900 mt-1">{product.price.toLocaleString('tr-TR')} {product.currency}</p>
                           {product.attributes && (
                               <div className="flex gap-1 mt-1 flex-wrap">
                                   {Object.entries(product.attributes).slice(0, 2).map(([k, v]) => (
                                       <span key={k} className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-sm">{v}</span>
                                   ))}
                               </div>
                           )}
                       </div>
                     </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-24 px-6 text-gray-500 bg-gray-50/50 rounded-xl border border-dashed border-burgundy-100 mx-auto max-w-2xl">
                  {/* İkon veya Dekoratif Öğe */}
                  <div className="mb-6 flex justify-center text-burgundy-900/20">
                    <Star size={48} strokeWidth={1} />
                  </div>
                  
                  <h3 className="text-3xl mb-4 font-serif text-burgundy-900 font-medium">
                    Çok Yakında...
                  </h3>
                  
                  <p className="text-lg text-gray-600 mb-2 font-light">
                    "<span className="font-medium text-burgundy-800">{subCategoryQuery ? decodeURIComponent(subCategoryQuery) : (searchQuery || pageTitle)}</span>" 
                    seçiminiz için özel parçalar hazırlanıyor.
                  </p>
                  
                  <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
                    Bu koleksiyon henüz vitrinimizde yerini almadı. Dilerseniz filtreleri temizleyerek diğer eşsiz tasarımlarımızı keşfedebilirsiniz.
                  </p>
                  
                  <button 
                    onClick={clearAllFilters}
                    className="px-8 py-3 bg-burgundy-900 text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-burgundy-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Tüm Koleksiyonu Keşfet
                  </button>
                </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default CategoryPage;