import { Product, Category, Brand, MenuItem, Review, FilterConfig } from './types';

// Mega Menu Configuration
export const NAVIGATION_LINKS: MenuItem[] = [
  { 
    label: 'KADIN', 
    path: '/category/women',
    featuredImage: 'https://images.unsplash.com/photo-1619086303291-0ef7699e4b31?q=80&w=1012&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
    subCategories: [
      { title: 'Giyim', items: ['Elbiseler', 'Tişörtler', 'Pantolonlar', 'Ceketler', 'Etekler'] },
      { title: 'Ayakkabı', items: ['Topuklu', 'Spor Ayakkabı', 'Bot & Çizme', 'Sandalet'] },
      { title: 'Aksesuar', items: ['Çantalar', 'Cüzdanlar', 'Şapkalar', 'Kemerler'] }
    ]
  },
  { 
    label: 'ERKEK', 
    path: '/category/men',
    featuredImage: 'https://images.unsplash.com/photo-1642886512785-b5fee9faad7f?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
    subCategories: [
        { title: 'Giyim', items: ['Takım Elbise', 'Gömlek', 'Tişört', 'Pantolon'] },
        { title: 'Ayakkabı', items: ['Klasik', 'Spor Ayakkabı', 'Bot'] },
        { title: 'Aksesuar', items: ['Saatler', 'Kemerler', 'Cüzdanlar'] }
    ]
  },
  {
      label: 'ÇOCUK',
      path: '/category/kids',
      featuredImage: 'https://images.unsplash.com/photo-1714889247493-f124971ec31b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      subCategories: [
          { title: 'Kız Çocuk', items: ['Elbiseler', 'Ayakkabılar', 'Takımlar'] },
          { title: 'Erkek Çocuk', items: ['Tişörtler', 'Pantolonlar', 'Spor Ayakkabılar'] },
          { title: 'Bebek', items: ['Yenidoğan', 'Aksesuarlar'] }
      ]
  },
  { 
    label: 'ÇANTA', 
    path: '/category/bags',
    featuredImage: '/bag.jpeg', 
    subCategories: [
        { title: 'Stil', items: ['Omuz Çantaları', 'Sırt Çantaları', 'Portföy', 'Cüzdanlar'] },
        { title: 'Materyal', items: ['Deri', 'Süet', 'Kumaş', 'Kürk', 'Timsah Derisi'] }
    ]
  },
  { label: 'AYAKKABI', path: '/category/shoes' },
  { label: 'MÜCEVHER', path: '/category/jewelry' },
  { label: 'KOZMETİK', path: '/category/beauty' },
];

export const CATEGORY_FILTER_CONFIG: Record<string, FilterConfig[]> = {
  'default': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'sizes', label: 'Beden', type: 'checkbox' },
  ],
  'women': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'sizes', label: 'Beden', type: 'checkbox' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
    { key: 'style', label: 'Stil', type: 'checkbox' },
  ],
  'men': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'sizes', label: 'Beden', type: 'checkbox' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
    { key: 'fit', label: 'Kesim', type: 'checkbox' },
  ],
  'kids': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'sizes', label: 'Yaş Grubu', type: 'checkbox' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
  ],
  'bags': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
    { key: 'bagSize', label: 'Boyut', type: 'checkbox' },
  ],
  'shoes': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'colors', label: 'Renk', type: 'color' },
    { key: 'sizes', label: 'Numara', type: 'checkbox' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
  ],
  'jewelry': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'material', label: 'Materyal', type: 'checkbox' },
    { key: 'gemstone', label: 'Değerli Taş', type: 'checkbox' },
    { key: 'style', label: 'Stil', type: 'checkbox' },
  ],
  'beauty': [
    { key: 'brand', label: 'Marka', type: 'checkbox' },
    { key: 'type', label: 'Ürün Tipi', type: 'checkbox' },
    { key: 'skinType', label: 'Cilt Tipi', type: 'checkbox' },
    { key: 'finish', label: 'Bitiş', type: 'checkbox' },
  ]
};

export const MOCK_PRODUCTS: Product[] = [
  // --- WOMEN ---
  { 
    id: 'w-1', title: 'İpek Gece Elbisesi', price: 45000, currency: 'TL', category: 'Women', gender: 'women',
    image: '/ipekgece.jpg',
    rating: 4.8, reviewCount: 24, colors: ['Siyah', 'Kırmızı'], sizes: ['36', '38', '40'], brand: 'GUCCI',
    attributes: { material: 'İpek', style: 'Gece' }
  },
  { 
    id: 'w-2', title: 'Klasik Trençkot', price: 32000, currency: 'TL', category: 'Women', gender: 'women',
    image: '/klasiktrenckot.jpeg',
    rating: 4.9, reviewCount: 56, colors: ['Bej'], sizes: ['36', '38', '40', '42'], brand: 'BURBERRY',
    attributes: { material: 'Pamuk', style: 'Klasik' }
  },
  { 
    id: 'w-3', title: 'Kaşmir Balıkçı Yaka', price: 12500, currency: 'TL', category: 'Women', gender: 'women',
    image: '/kasmirbalikciyaka.jpeg',
    rating: 5.0, reviewCount: 12, colors: ['Kahverengi'], sizes: ['S', 'M', 'L'], brand: 'LORO PIANA',
    attributes: { material: 'Kaşmir', style: 'Günlük' }
  },
  { 
    id: 'w-4', title: 'Çiçekli Yazlık Elbise', price: 8900, currency: 'TL', category: 'Women', gender: 'women',
    image: '/cicekliyazelbise.jpeg',
    rating: 4.7, reviewCount: 34, colors: ['Yeşil', 'Beyaz'], sizes: ['34', '36', '38'], brand: 'ZIMMERMANN',
    attributes: { material: 'Keten', style: 'Yazlık' }
  },
  { 
    id: 'w-5', title: 'Yüksek Bel Pantolon', price: 7500, currency: 'TL', category: 'Women', gender: 'women',
    image: '/yuksekbelpantolon.jpeg',
    rating: 4.6, reviewCount: 18, colors: ['Siyah', 'Lacivert'], sizes: ['36', '38', '40'], brand: 'MAX MARA',
    attributes: { material: 'Yün', style: 'Resmi' }
  },
  { 
    id: 'w-6', title: 'Deri Biker Ceket', price: 28000, currency: 'TL', category: 'Women', gender: 'women',
    image: '/deribikerceket.jpeg',
    rating: 4.9, reviewCount: 42, colors: ['Siyah'], sizes: ['36', '38', '40'], brand: 'SAINT LAURENT',
    attributes: { material: 'Deri', style: 'Asi' }
  },
  { 
    id: 'w-7', title: 'Pileli Midi Etek', price: 9200, currency: 'TL', category: 'Women', gender: 'women',
    image: '/pileli-midietek.jpeg',
    rating: 4.5, reviewCount: 15, colors: ['Gri'], sizes: ['36', '38'], brand: 'PRADA',
    attributes: { material: 'Polyester', style: 'Günlük' }
  },
  { 
    id: 'w-8', title: 'İpek Bluz', price: 6800, currency: 'TL', category: 'Women', gender: 'women',
    image: '/ipek-bluz.jpeg',
    rating: 4.8, reviewCount: 22, colors: ['Beyaz', 'Fildişi'], sizes: ['34', '36', '38', '40'], brand: 'CHLOÉ',
    attributes: { material: 'İpek', style: 'Resmi' }
  },
  { 
    id: 'w-9', title: 'Özel Tasarım Jean Pantolon', price: 5500, currency: 'TL', category: 'Women', gender: 'women',
    image: '/designerjean.jpeg',
    rating: 4.7, reviewCount: 89, colors: ['Mavi'], sizes: ['26', '27', '28', '29', '30'], brand: 'CELINE',
    attributes: { material: 'Denim', style: 'Günlük' }
  },
  { 
    id: 'w-10', title: 'Kadife Blazer', price: 18500, currency: 'TL', category: 'Women', gender: 'women',
    image: '/kadifeblazer.jpeg', 
    rating: 4.9, reviewCount: 7, colors: ['Bordo', 'Siyah'], sizes: ['38', '40', '42'], brand: 'TOM FORD',
    attributes: { material: 'Kadife', style: 'Resmi' }
  },

  // --- MEN ---
  // constants.ts dosyasındaki MOCK_PRODUCTS dizisinin içine, diğer erkek ürünlerinin yanına ekle:
  { 
    id: 'm-new', title: 'İpek Karışımlı Takım Elbise', price: 85000, currency: 'TL', category: 'Men', gender: 'men',
    image: '/italyan-takim.jpeg', // Mevcut bir görseli placeholder olarak kullandım
    rating: 5.0, reviewCount: 3, colors: ['Siyah'], sizes: ['48', '50', '52'], brand: 'TOM FORD',
    attributes: { material: 'İpek', fit: 'Slim' }
  },
  { 
    id: 'm-2', title: 'Klasik Oxford Gömlek', price: 4500, currency: 'TL', category: 'Men', gender: 'men',
    image: '/oxford-gomlek.jpeg',
    rating: 4.6, reviewCount: 32, colors: ['Beyaz', 'Mavi'], sizes: ['M', 'L', 'XL'], brand: 'RALPH LAURENT',
    attributes: { material: 'Pamuk', fit: 'Slim' }
  },
  { 
    id: 'm-3', title: 'Deri Loafer', price: 18000, currency: 'TL', category: 'Men', gender: 'men',
    image: '/saintlaurent-loafer.jpeg',
    rating: 4.8, reviewCount: 21, colors: ['Kahverengi', 'Siyah'], sizes: ['41', '42', '43', '44'], brand: 'SAINT LAURENT',
    attributes: { material: 'Deri', fit: 'Standart' }
  },
  { 
    id: 'm-4', title: 'Spor Chino Pantolon', price: 3800, currency: 'TL', category: 'Men', gender: 'men',
    image: '/spor-chino.jpeg',
    rating: 4.5, reviewCount: 45, colors: ['Bej', 'Lacivert'], sizes: ['30', '32', '34'], brand: 'BOSS',
    attributes: { material: 'Pamuk', fit: 'Slim' }
  },
  { 
    id: 'm-5', title: 'Merinos Yün Kazak', price: 6200, currency: 'TL', category: 'Men', gender: 'men',
    image: '/bej-yun-kazak.jpeg',
    rating: 4.9, reviewCount: 18, colors: ['Bej'], sizes: ['M', 'L', 'XL'], brand: 'ZEGNA',
    attributes: { material: 'Yün', fit: 'Normal' }
  },
  { 
    id: 'm-6', title: 'Smokin Ceket', price: 42000, currency: 'TL', category: 'Men', gender: 'men',
    image: '/smokin-ceket.jpeg',
    rating: 5.0, reviewCount: 6, colors: ['Siyah', 'Beyaz'], sizes: ['50', '52'], brand: 'TOM FORD',
    attributes: { material: 'Yün', fit: 'Slim' }
  },
  { 
    id: 'm-7', title: 'Özel Tasarım Sneaker', price: 24000, currency: 'TL', category: 'Men', gender: 'men',
    image: '/gucci-sneaker.jpeg',
    rating: 4.7, reviewCount: 67, colors: ['Beyaz', 'Siyah'], sizes: ['40', '41', '42', '43', '44'], brand: 'GUCCI',
    attributes: { material: 'Deri', fit: 'Oversize' }
  },
  { 
    id: 'm-8', title: 'Kışlık Parka', price: 35000, currency: 'TL', category: 'Men', gender: 'men',
    image: '/kislik-parka.jpeg',
    rating: 4.9, reviewCount: 30, colors: ['Siyah', 'Lacivert'], sizes: ['M', 'L', 'XL'], brand: 'MONCLER',
    attributes: { material: 'Naylon', fit: 'Normal' }
  },
  { 
    id: 'm-9', title: 'Deri Kemer', price: 8500, currency: 'TL', category: 'Men', gender: 'men',
    image: '/gucci-kemer.jpeg',
    rating: 4.8, reviewCount: 50, colors: ['Siyah', 'Kahverengi'], sizes: ['90', '95', '100'], brand: 'GUCCI',
    attributes: { material: 'Deri', fit: 'Standart' }
  },
  { 
    id: 'm-10', title: 'İpek Kravat', price: 3200, currency: 'TL', category: 'Men', gender: 'men',
    image: '/luxury-tie.jpeg',
    rating: 4.6, reviewCount: 12, colors: ['Kırmızı', 'Mavi'], sizes: ['Tek Ebat'], brand: 'HERMÈS',
    attributes: { material: 'İpek', fit: 'Standart' }
  },

  // --- KIDS ---
  { 
    id: 'k-1', title: 'Ekose Pamuklu Elbise Kız Çocuk', price: 8500, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/kids-cotton-dress.jpeg',
    rating: 5.0, reviewCount: 10, colors: ['Bej'], sizes: ['4Y', '6Y', '8Y'], brand: 'BURBERRY',
    attributes: { material: 'Pamuk', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-2', title: 'Kadife Parti Elbisesi Kız Çocuk', price: 6500, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/suede-dress-kids.jpeg',
    rating: 4.8, reviewCount: 15, colors: ['Kırmızı', 'Lacivert'], sizes: ['6Y', '8Y', '10Y'], brand: 'GUCCI',
    attributes: { material: 'Kadife', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-3', title: 'Erkek Çocuk Takım', price: 7200, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/suit-boys.jpeg',
    rating: 4.9, reviewCount: 8, colors: ['Lacivert', 'Siyah'], sizes: ['4Y', '6Y', '8Y'], brand: 'ARMANI JUNIOR',
    attributes: { material: 'Yün Karışım', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-4', title: 'Yenidoğan Tulum Seti', price: 3500, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/bebek-tulum-set.jpeg',
    rating: 5.0, reviewCount: 25, colors: ['Beyaz', 'Mavi'], sizes: ['0-3M', '3-6M'], brand: 'RALPH LAURENT',
    attributes: { material: 'Pamuk', ageGroup: 'Bebek' }
  },
  { 
    id: 'k-5', title: 'Çocuk Deri Sneaker', price: 5800, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/derisneakercocuk.jpeg',
    rating: 4.7, reviewCount: 40, colors: ['Beyaz', 'Siyah'], sizes: ['28', '30', '32'], brand: 'GOLDEN GOOSE',
    attributes: { material: 'Deri', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-6', title: 'Kot Ceket', price: 4200, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/kotceket.jpeg',
    rating: 4.6, reviewCount: 18, colors: ['Mavi'], sizes: ['8Y', '10Y', '12Y'], brand: 'DIESEL',
    attributes: { material: 'Denim', ageGroup: 'Genç' }
  },
  { 
    id: 'k-7', title: 'Şişme Mont', price: 9500, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/sismemont.jpeg',
    rating: 5.0, reviewCount: 22, colors: ['Kırmızı', 'Mavi'], sizes: ['6Y', '8Y', '10Y'], brand: 'MONCLER',
    attributes: { material: 'Naylon', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-8', title: 'Tütü Etek Kız Çocuk', price: 3800, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/tutuetek.png',
    rating: 4.8, reviewCount: 14, colors: ['Pembe', 'Siyah'], sizes: ['4Y', '6Y'], brand: 'TUTU DU MONDE',
    attributes: { material: 'Tül', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-9', title: 'Yün Kazak', price: 4500, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/bonpoint-yun-hırka.jpeg',
    rating: 4.7, reviewCount: 9, colors: ['Gri', 'Lacivert'], sizes: ['4Y', '6Y', '8Y'], brand: 'BONPOINT',
    attributes: { material: 'Yün', ageGroup: 'Çocuk' }
  },
  { 
    id: 'k-10', title: 'Okul Çantası', price: 5200, currency: 'TL', category: 'Kids', gender: 'kids',
    image: '/okulcanta.jpeg',
    rating: 4.9, reviewCount: 30, colors: ['Kahverengi'], sizes: ['Tek Ebat'], brand: 'GUCCI',
    attributes: { material: 'Kanvas', ageGroup: 'Genç' }
  },

  // --- BAGS ---
  { 
    id: 'b-1', title: 'Kapitone Deri Çanta', price: 95000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/kapitonederi.jpeg',
    rating: 5.0, reviewCount: 124, colors: ['Siyah', 'Bej'], sizes: ['Orta'], brand: 'YSL',
    attributes: { material: 'Deri', bagSize: 'Orta' }
  },
  { 
    id: 'b-2', title: 'Kanvas Tote Çanta', price: 65000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/kanvas-tote.jpeg',
    rating: 4.8, reviewCount: 88, colors: ['Kahverengi', 'Mavi'], sizes: ['Büyük'], brand: 'DIOR',
    attributes: { material: 'Kumaş', bagSize: 'Büyük' }
  },
  { 
    id: 'b-3', title: 'Mini Çapraz Çanta', price: 42000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/mini-capraz-canta.jpeg',
    rating: 4.7, reviewCount: 45, colors: ['Siyah'], sizes: ['Mini'], brand: 'JACQUEMUS',
    attributes: { material: 'Deri', bagSize: 'Mini' }
  },
  { 
    id: 'b-4', title: 'Klasik Kapaklı Çanta', price: 280000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/flap-bag.jpeg', 
    rating: 5.0, reviewCount: 200, colors: ['Lacivert'], sizes: ['Orta'], brand: 'CHANEL',
    attributes: { material: 'Deri', bagSize: 'Orta' }
  },
  { 
    id: 'b-5', title: 'Süet Hobo Çanta', price: 55000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/suede-hobo-bag.jpeg',
    rating: 4.6, reviewCount: 23, colors: ['Kahverengi'], sizes: ['Büyük'], brand: 'GUCCI',
    attributes: { material: 'Süet', bagSize: 'Büyük' }
  },
  { 
    id: 'b-6', title: 'Örgü Deri Tote Çanta', price: 82000, currency: 'TL', category: 'Bags', gender: 'women',
    image: 'orgu-deri-canta.jpeg', // Reusing placeholder
    rating: 4.9, reviewCount: 34, colors: ['Yeşil', 'Siyah'], sizes: ['Küçük'], brand: 'BOTTEGA VENETA',
    attributes: { material: 'Deri', bagSize: 'Küçük' }
  },
  { 
    id: 'b-7', title: 'Sırt Çantası', price: 48000, currency: 'TL', category: 'Bags', gender: 'unisex',
    image: '/prada-sirtcantasi.jpeg',
    rating: 4.8, reviewCount: 56, colors: ['Siyah'], sizes: ['Orta'], brand: 'PRADA',
    attributes: { material: 'Kumaş', bagSize: 'Orta' }
  },
  { 
    id: 'b-8', title: 'Timsah Desenli Çanta', price: 120000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/timsah-canta.jpeg',
    rating: 5.0, reviewCount: 5, colors: ['Kahverengi'], sizes: ['Orta'], brand: 'HERMÈS',
    attributes: { material: 'Timsah Derisi', bagSize: 'Orta' }
  },
  { 
    id: 'b-9', title: 'Bel Çantası', price: 35000, currency: 'TL', category: 'Bags', gender: 'unisex',
    image: '/gucci-canta.jpeg', 
    rating: 4.5, reviewCount: 28, colors: ['Siyah'], sizes: ['Küçük'], brand: 'GUCCI',
    attributes: { material: 'Deri', bagSize: 'Küçük' }
  },
  { 
    id: 'b-10', title: 'Bucket Çanta', price: 29000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/mansur-gavriel-bucket-canta.jpeg',
    rating: 4.7, reviewCount: 19, colors: ['Kırmızı', 'Siyah'], sizes: ['Orta'], brand: 'MANSUR GAVRIEL',
    attributes: { material: 'Deri', bagSize: 'Orta' }
  },

  // --- JEWELRY ---
  { 
    id: 'j-1', title: 'Pırlanta Tektaş Yüzük', price: 250000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/tektas-yuzuk.jpeg',
    rating: 5.0, reviewCount: 10, colors: ['Gümüş'], sizes: ['50', '52', '54'], brand: 'TIFFANY & CO.',
    attributes: { material: 'Beyaz Altın', gemstone: 'Pırlanta', style: 'Düğün' }
  },
  { 
    id: 'j-2', title: 'Zincir Altın Kolye', price: 85000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/gold-chain.jpeg',
    rating: 4.9, reviewCount: 25, colors: ['Altın'], sizes: ['Standart'], brand: 'CARTIER',
    attributes: { material: 'Sarı Altın', gemstone: 'Yok', style: 'Klasik' }
  },
  { 
    id: 'j-3', title: 'İnci Küpe', price: 22000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/inci-mikimoto-kupe.jpeg',
    rating: 4.8, reviewCount: 40, colors: ['İnci'], sizes: ['Standart'], brand: 'MIKIMOTO',
    attributes: { material: 'Beyaz Altın', gemstone: 'İnci', style: 'Klasik' }
  },
  { 
    id: 'j-4', title: 'Safir Kolye Ucu', price: 120000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/safir-kolye-ucu.jpeg',
    rating: 5.0, reviewCount: 5, colors: ['Mavi'], sizes: ['Standart'], brand: 'BVLGARI',
    attributes: { material: 'Platin', gemstone: 'Safir', style: 'Gösterişli' }
  },
  { 
    id: 'j-5', title: 'Lüks Çelik Saat', price: 4500000, currency: 'TL', category: 'Jewelry', gender: 'men',
    image: '/rolex-saat.jpeg',
    rating: 5.0, reviewCount: 18, colors: ['Gümüş'], sizes: ['41mm'], brand: 'ROLEX',
    attributes: { material: 'Çelik', gemstone: 'Yok', style: 'Spor' }
  },
  { 
    id: 'j-6', title: 'Love Bilezik', price: 180000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/love-bilezik.jpeg',
    rating: 4.9, reviewCount: 150, colors: ['Altın', 'Rose Altın'], sizes: ['16', '17', '18'], brand: 'CARTIER',
    attributes: { material: 'Rose Altın', gemstone: 'Yok', style: 'Modern' }
  },
  { 
    id: 'j-7', title: 'Zümrüt Kokteyl Yüzük', price: 155000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/zumrut-yuzuk.jpeg',
    rating: 4.8, reviewCount: 8, colors: ['Yeşil'], sizes: ['52', '54'], brand: 'CHOPARD',
    attributes: { material: 'Sarı Altın', gemstone: 'Zümrüt', style: 'Gösterişli' }
  },
  { 
    id: 'j-8', title: 'Gümüş Kol Düğmesi', price: 9500, currency: 'TL', category: 'Jewelry', gender: 'men',
    image: '/kol-dugmesi.jpeg',
    rating: 4.7, reviewCount: 12, colors: ['Gümüş'], sizes: ['Standart'], brand: 'MONTBLANC',
    attributes: { material: 'Gümüş', gemstone: 'Yok', style: 'Resmi' }
  },
  { 
    id: 'j-9', title: 'Pırlanta Halka Küpe', price: 65000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/halka-kupe-pirlanta.jpeg',
    rating: 4.9, reviewCount: 22, colors: ['Gümüş', 'Altın'], sizes: ['Orta'], brand: 'TIFFANY & CO.',
    attributes: { material: 'Beyaz Altın', gemstone: 'Pırlanta', style: 'Modern' }
  },
  { 
    id: 'j-10', title: 'Charm Bileklik', price: 15000, currency: 'TL', category: 'Jewelry', gender: 'women',
    image: '/charm-bileklik.jpeg',
    rating: 4.6, reviewCount: 55, colors: ['Gümüş'], sizes: ['18', '19'], brand: 'PANDORA',
    attributes: { material: 'Gümüş', gemstone: 'Kristal', style: 'Günlük' }
  },

  // --- BEAUTY ---
  { 
    id: 'bt-1', title: 'İkonik Kırmızı Ruj', price: 1800, currency: 'TL', category: 'Beauty', gender: 'women',
    image: '/kirmiziruj.jpeg',
    rating: 4.9, reviewCount: 300, colors: ['Kırmızı'], sizes: ['Standart'], brand: 'YSL',
    attributes: { type: 'Makyaj', finish: 'Mat' }
  },
  { 
    id: 'bt-2', title: 'Anti-Aging Krem', price: 12000, currency: 'TL', category: 'Beauty', gender: 'unisex',
    image: '/anti-aging-krem.jpeg',
    rating: 5.0, reviewCount: 85, colors: ['Beyaz'], sizes: ['50ml'], brand: 'LA MER',
    attributes: { type: 'Cilt Bakımı', skinType: 'Kuru' }
  },
  { 
    id: 'bt-3', title: 'Çiçeksi Parfüm', price: 6500, currency: 'TL', category: 'Beauty', gender: 'women',
    image: '/dior-parfum.jpeg',
    rating: 4.8, reviewCount: 120, colors: ['Altın'], sizes: ['100ml'], brand: 'DIOR',
    attributes: { type: 'Parfüm', finish: 'Saten' }
  },
  { 
    id: 'bt-4', title: 'Yüksek Kapatıcı Fondöten', price: 2400, currency: 'TL', category: 'Beauty', gender: 'women',
    image: '/fondoten.jpeg',
    rating: 4.7, reviewCount: 90, colors: ['Bej'], sizes: ['30ml'], brand: 'ESTÉE LAUDER',
    attributes: { type: 'Makyaj', finish: 'Mat' }
  },
  { 
    id: 'bt-5', title: 'Nemlendirici Yüz Serumu', price: 4200, currency: 'TL', category: 'Beauty', gender: 'unisex',
    image: '/serum-nemlendirici.jpeg',
    rating: 4.9, reviewCount: 65, colors: ['Şeffaf'], sizes: ['30ml'], brand: 'SKINCEUTICALS',
    attributes: { type: 'Cilt Bakımı', skinType: 'Tümü' }
  },
  { 
    id: 'bt-6', title: 'Hacim Veren Maskara', price: 1200, currency: 'TL', category: 'Beauty', gender: 'women',
    image: '/lancome-maskara.jpeg',
    rating: 4.6, reviewCount: 200, colors: ['Siyah'], sizes: ['Standart'], brand: 'LANCÔME',
    attributes: { type: 'Makyaj', finish: 'Doğal' }
  },
  { 
    id: 'bt-7', title: 'Göz Farı Paleti', price: 3500, currency: 'TL', category: 'Beauty', gender: 'women',
    image: '/tomford-gozmakyaj.jpeg',
    rating: 4.8, reviewCount: 75, colors: ['Çok Renkli'], sizes: ['Standart'], brand: 'TOM FORD',
    attributes: { type: 'Makyaj', finish: 'Işıltılı' }
  },
  { 
    id: 'bt-8', title: 'Saç Bakım Yağı', price: 2100, currency: 'TL', category: 'Beauty', gender: 'unisex',
    image: '/sac-yagi.jpeg',
    rating: 4.9, reviewCount: 150, colors: ['Altın'], sizes: ['100ml'], brand: 'KÉRASTASE',
    attributes: { type: 'Saç Bakımı', skinType: 'Tümü' }
  },
  { 
    id: 'bt-9', title: 'Kokulu Mum', price: 2800, currency: 'TL', category: 'Beauty', gender: 'unisex',
    image: '/kokulu-mum.jpeg',
    rating: 4.7, reviewCount: 40, colors: ['Beyaz'], sizes: ['190g'], brand: 'DIPTYQUE',
    attributes: { type: 'Parfüm', finish: 'Doğal' }
  },
  { 
    id: 'bt-10', title: 'Peeling Etkili Scrub', price: 1500, currency: 'TL', category: 'Beauty', gender: 'unisex',
    image: '/aesop-cilt.jpeg',
    rating: 4.6, reviewCount: 55, colors: ['Yeşil'], sizes: ['200ml'], brand: 'AESOP',
    attributes: { type: 'Cilt Bakımı', skinType: 'Yağlı' }
  },
  
  // Re-adding original mocks that were generic enough
  { 
    id: 'shoes-1', title: 'Miu Miu Süet Sneaker', price: 28500, currency: 'TL', category: 'Shoes', gender: 'women',
    image: '/miumiu-suet.jpeg',
    rating: 4.9, reviewCount: 56, colors: ['Bej', 'Kahverengi'], sizes: ['36', '37', '38', '39', '40'], brand: 'MIU MIU',
    attributes: { material: 'Süet', heelHeight: 'Düz', style: 'Günlük' }
  },
  {
    id: 'shoes-6', title: 'Klasik Deri Çizme', price: 35000, currency: 'TL', category: 'Shoes', gender: 'women',
    image: '/leather-boot.jpeg',
    rating: 4.9, reviewCount: 11, colors: ['Bordo'], sizes: ['37', '38', '39'], brand: 'PRADA',
    attributes: { material: 'Deri', heelHeight: 'Yüksek', style: 'Klasik' }
  },
];

export const POPULAR_PRODUCTS: Product[] = [
  { 
    id: 'pop-1', title: 'YSL Kürk Detaylı Çanta', price: 92000, currency: 'TL', category: 'Bags', gender: 'women',
    image: '/YSL-fur-bag.jpeg',
    rating: 4.9, reviewCount: 18, colors: ['Kahverengi'], sizes: ['Orta'], brand: 'YSL',
    attributes: { material: 'Kürk', style: 'Kışlık' }
  },
  {
    id: 'pop-2', title: 'Chanel İnci Kolye & Broş', price: 45000, currency: 'TL', category: 'Accessories', gender: 'women',
    image: '/chanel-inci-kolye.jpeg',
    rating: 5.0, reviewCount: 12, colors: ['İnci', 'Siyah'], sizes: ['Standart'], brand: 'CHANEL',
    attributes: { material: 'İnci', style: 'Gösterişli' }
  },
  {
    id: 'pop-3', title: 'Gümüş Kılıç Topuk Bot', price: 58000, currency: 'TL', category: 'Shoes', gender: 'women',
    image: '/kilic-topuk-bot.jpeg', 
    rating: 4.8, reviewCount: 7, colors: ['Siyah'], sizes: ['38', '39'], brand: 'CESARE PACIOTTI',
    attributes: { material: 'Deri', heelHeight: 'Yüksek', style: 'Gotik' }
  }
];

export const CATEGORY_CARDS: Category[] = [
  { id: 'cat-1', title: 'KADIN', image: '/model-women.jpeg', path: '/category/women' },
  { id: 'cat-2', title: 'ERKEK', image: '/male-model.jpeg', path: '/category/men' },
  { id: 'cat-3', title: 'ÇANTA', image: '/ysl-handbag.jpeg', path: '/category/bags' },
];

export const FEATURED_BRANDS: Brand[] = [
  { id: 'brand-1', name: 'YSL', image: '/YSL-brand.jpeg' },
  { id: 'brand-2', name: 'CHANEL', image: '/Chanel-brand.jpeg' },
  { id: 'brand-3', name: 'HERMÈS', image: '/Hermes.jpeg' },
  { id: 'brand-4', name: 'THE ROW', image: '/the-row.jpeg' },
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', productId: 'shoes-1', user: 'Ayşe K.', date: '15 Oca 2026', rating: 5, comment: 'Paketleme çok özenli ve lüks bir deneyim sundu. Başından sonuna kadar mükemmel.' },
  { id: 'r2', productId: 'shoes-1', user: 'Mehmet D.', date: '10 Oca 2026', rating: 5, comment: 'Beklenenden daha hızlı teslim edildi. Ürün kalitesi olağanüstü - her kuruş değerinde.' },
  { id: 'r3', productId: 'w-1', user: 'Elif S.', date: '8 Oca 2026', rating: 5, comment: 'Materyal kalitesi çok üstün. Tüm beklentilerimi aştı, gerçekte görünce çok daha güzel.' },
  { id: 'r4', productId: 'w-1', user: 'Zeynep T.', date: '5 Oca 2026', rating: 5, comment: 'Kusursuz işçilik. Detaylara verilen özen gerçekten dikkat çekici.' },
  { id: 'r5', productId: 'b-1', user: 'Burcu N.', date: '1 Oca 2026', rating: 5, comment: 'Her yönüyle beklentilerimi aştı. Gerçek bir yatırım parçası.' },
  { id: 'r6', productId: 'b-1', user: 'Hande M.', date: '28 Ara 2025', rating: 5, comment: 'Sunum ve unboxing deneyimi lüksleştirilmiş. Kesinlikle tavsiye ediyorum.' },
  { id: 'r7', productId: 'j-1', user: 'Gülçin A.', date: '25 Ara 2025', rating: 5, comment: 'Harika kalite ve üstün bitiriş. Tam aradığım şey.' },
  { id: 'r8', productId: 'pop-1', user: 'Selin B.', date: '20 Ara 2025', rating: 5, comment: 'Premium materyaller ve zarif tasarım. Yatırım yapılmaya değer.' },
];

export const FILTER_OPTIONS = {
  colors: ['Siyah', 'Beyaz', 'Kırmızı', 'Bej', 'Mavi', 'Yeşil', 'Kahverengi', 'Gri', 'Altın', 'Gümüş', 'Sarı', 'Pembe', 'Lacivert', 'Bordo', 'Leopar', 'İnci'],
  sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', 'Standart', 'Orta', 'Büyük'],
  brands: ['YSL', 'CHANEL', 'DIOR', 'PRADA', 'HERMÈS', 'THE ROW', 'MIU MIU', 'GIVENCHY', 'AUDEMARS PIGUET', 'GUCCI', 'BURBERRY', 'LORO PIANA', 'ZIMMERMANN', 'MAX MARA', 'SAINT LAURENT', 'CHLOÉ', 'CELINE', 'TOM FORD', 'BRUNELLO CUCINELLI', 'RALPH LAURENT', 'TOD\'S', 'BOSS', 'ZEGNA', 'BALENCIAGA', 'MONCLER', 'ARMANI JUNIOR', 'GOLDEN GOOSE', 'DIESEL', 'TUTU DU MONDE', 'BONPOINT', 'JACQUEMUS', 'BOTTEGA VENETA', 'MANSUR GAVRIEL', 'TIFFANY & CO.', 'CARTIER', 'MIKIMOTO', 'BVLGARI', 'ROLEX', 'CHOPARD', 'MONTBLANC', 'PANDORA', 'LA MER', 'ESTÉE LAUDER', 'SKINCEUTICALS', 'LANCÔME', 'KÉRASTASE', 'DIPTYQUE', 'AESOP']
};