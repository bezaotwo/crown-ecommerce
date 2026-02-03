export interface Product {
  id: string;
  title: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  colors: string[];
  sizes: string[];
  brand: string;
  gender?: 'women' | 'men' | 'kids' | 'unisex';
  // New field for dynamic attributes (Material, Style, Season, etc.)
  attributes?: Record<string, string>;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  path: string;
}

export interface Brand {
  id: string;
  name: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SubCategory {
  title: string;
  items: string[];
}

export interface MenuItem {
  label: string;
  path: string;
  subCategories?: SubCategory[];
  featuredImage?: string;
}

export interface Review {
  id: string;
  productId: string;
  user: string;
  date: string;
  rating: number;
  comment: string;
}

export interface SearchHistoryItem {
  term: string;
  timestamp: number;
}

// Configuration for which filters show up on which category page
export interface FilterConfig {
  key: string;       // The property name in Product or Product.attributes
  label: string;     // Display name (e.g., "Materyal")
  type: 'checkbox' | 'range' | 'color'; 
}