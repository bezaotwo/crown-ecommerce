import React from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';

/**
 * CROWN - Classy Retro-Futurism Product Card Component
 * 
 * Design System: "2001: A Space Odyssey meets High-Fashion Editorial"
 * - Velvet Maroon (#5D101D) primary actions
 * - Warm Beige/Cream (#FDFBF7) pristine canvas
 * - Liquid Chrome gradients for futuristic accents
 * - Pill-shaped buttons and containers
 * - Hydraulic/magnetic hover transitions (0.6s cubic-bezier)
 * - Floating gallery shadow effects
 */

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  category: string;
  price: number;
  currency: string;
  rating: number;
  onQuickView?: () => void;
  onWishlist?: () => void;
  onAddToCart?: () => void;
  isWishlisted?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  image,
  title,
  category,
  price,
  currency,
  rating,
  onQuickView,
  onWishlist,
  onAddToCart,
  isWishlisted = false,
}) => {
  return (
    <div className="group block h-full">
      {/* FLOATING GALLERY CARD - Soft shadow, rounded corners */}
      <div className="floating-card bg-white rounded-3xl overflow-hidden h-full flex flex-col">
        
        {/* IMAGE SECTION - Pill-shaped top container */}
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-beige-100 rounded-t-3xl">
          <img 
            src={image} 
            alt={title} 
            loading="lazy"
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />
          
          {/* Soft maroon gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* QUICK VIEW BUTTON - Pill-shaped, beige background */}
          <button 
            onClick={onQuickView}
            className="absolute top-4 left-4 p-3 pill-shape bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95 transition-all duration-500 hover:shadow-floating z-10"
            title="Quick View"
            aria-label="Quick view product"
          >
            <Eye size={18} className="stroke-[2.5]" />
          </button>

          {/* WISHLIST BUTTON - Pill-shaped, toggles maroon */}
          <button 
            onClick={onWishlist}
            className={`absolute top-4 right-4 p-3 pill-shape transition-all duration-500 z-10 ${
              isWishlisted 
                ? 'bg-maroon-900 text-beige-50 shadow-floating' 
                : 'bg-beige-50 text-maroon-900 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95'
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className="stroke-[2.5]" />
          </button>
        </div>

        {/* PRODUCT DATA SECTION */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
          
          {/* PRODUCT META */}
          <div className="space-y-4 mb-6">
            <p className="text-xs text-beige-600 uppercase tracking-[0.2em] font-light">
              {category}
            </p>
            <h4 className="font-serif font-semibold text-lg md:text-xl text-maroon-900 group-hover:text-maroon-700 transition-colors duration-500 line-clamp-2">
              {title}
            </h4>
            <p className="text-sm text-beige-600 font-light line-clamp-1">
              Premium Quality
            </p>
          </div>

          {/* PRICE & RATING */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-xl md:text-2xl font-serif font-semibold text-maroon-900">
                {price.toLocaleString('tr-TR')} {currency}
              </span>
              <div className="flex items-center space-x-1 opacity-70">
                <span className="text-xs text-beige-600 font-light">{rating}</span>
                <span className="text-xs text-maroon-900">★</span>
              </div>
            </div>

            {/* ADD TO CART BUTTON - Pill-shaped, velvet maroon gradient */}
            <button 
              onClick={onAddToCart}
              className="w-full pill-shape py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-700 hover:scale-105 active:scale-95 group/btn"
              style={{
                background: 'linear-gradient(135deg, #5D101D 0%, #74382e 100%)',
                color: '#FDFBF7',
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 8px 24px rgba(93, 16, 29, 0.2)'
              }}
              aria-label="Add to cart"
            >
              <span className="transition-all duration-500 group-hover/btn:tracking-widest">Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

/**
 * DESIGN SYSTEM SPECIFICATIONS
 * 
 * COLOR PALETTE:
 * ─────────────────────────────────────────
 * Primary - Deep Velvet Maroon: #5D101D
 *   Used for: Buttons, headings, primary actions
 *   Texture: Gradient (135deg, #5D101D → #74382e)
 *   Effect: Soft, luxurious, slightly warm undertone
 * 
 * Secondary - Warm Beige/Cream: #FDFBF7
 *   Used for: Background canvas, light accents
 *   Texture: Matte paper effect with subtle grain
 *   Effect: Pristine, high-quality feel
 * 
 * Accent - Liquid Chrome: #E8EAEF to #D4D8E0
 *   Used for: Borders, icon accents, futuristic touches
 *   Gradient: 90deg linear from light grey to cooler silver
 *   Effect: High-gloss metallic sheen
 * 
 * TYPOGRAPHY:
 * ─────────────────────────────────────────
 * Serif (Playfair Display): Headings, titles, premium feel
 *   - Font Weight: 600-700 (semibold to bold)
 *   - Letter Spacing: -0.02em to 0.05em
 *   - Usage: Section titles, product names
 * 
 * Sans (Lato): Body text, UI elements, modern readability
 *   - Font Weight: 300-500 (light to medium)
 *   - Letter Spacing: 0.1em for uppercase labels
 *   - Usage: Descriptions, prices, buttons
 * 
 * SHAPE LANGUAGE:
 * ─────────────────────────────────────────
 * Pill Shapes (border-radius: 9999px):
 *   - Buttons (all CTA elements)
 *   - Icon containers (eye, heart buttons)
 *   - Small decorative elements
 * 
 * Rounded Containers (border-radius: 1.5rem):
 *   - Product cards (rounded-3xl)
 *   - Image containers (top rounded)
 *   - Floating gallery cards
 * 
 * SPACING & SHADOWS:
 * ─────────────────────────────────────────
 * Floating Shadow (gallery effect):
 *   box-shadow: 0 20px 60px rgba(93, 16, 29, 0.15), 
 *               0 0 0 1px rgba(212, 216, 224, 0.3)
 *   On Hover: 0 40px 80px rgba(93, 16, 29, 0.2)
 *   Effect: Soft depth, pristine elevation
 * 
 * Chrome Inset Shadow:
 *   inset 0 1px 0 rgba(255, 255, 255, 0.8),
 *   inset 0 -1px 0 rgba(0, 0, 0, 0.1)
 *   Effect: High-gloss, polished metallic feel
 * 
 * MICRO-INTERACTIONS:
 * ─────────────────────────────────────────
 * Hydraulic Transition:
 *   Duration: 0.6s
 *   Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
 *   Effect: Slow, overshooting bounce (magnetic feel)
 *   Usage: Hover states, hover:scale-105
 * 
 * Image Zoom:
 *   Duration: 700ms
 *   Transform: scale-110 (10% zoom)
 *   Effect: Subtle reveal on hover
 * 
 * Stagger Animations:
 *   Button color: 500ms fade
 *   Text underline: 500ms expand
 *   Card lift: 600ms cubic-bezier
 * 
 * LAYOUT PHILOSOPHY:
 * ─────────────────────────────────────────
 * Editorial/Asymmetrical:
 *   - Break from rigid grids
 *   - Use varying card sizes or positions
 *   - Text placement off-center
 * 
 * Gallery Floating:
 *   - Cards appear to hover above surface
 *   - Large, soft shadows
 *   - Ample whitespace (gap-8 to gap-10)
 * 
 * 2001: A Space Odyssey Influence:
 *   - Clean geometric lines
 *   - Emphasis on proportion and balance
 *   - Minimal, luxurious aesthetic
 *   - Smooth, slow transitions
 */
