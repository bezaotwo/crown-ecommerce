# CROWN Design System
## Classy Retro-Futurism meets High-Fashion Surrealism

---

## 🎨 Design Philosophy

**Vision**: A pristine mid-century modern interior from the year 3000 — think *2001: A Space Odyssey* interiors mixed with high-fashion editorial layouts.

### Core Principles
✓ **Clean lines** and **high-gloss finishes**  
✓ **Chrome accents** and **velvet textures**  
✓ **NO grunge, rust, distress, or wasteland aesthetics** (absolutely no Fallout vibes!)  
✓ **Editorial/asymmetrical layouts** with **floating elements**  
✓ **Hydraulic hover effects** — smooth, slow, magnetic transitions  

---

## 🎭 Color Palette & Material Properties

### 1. **Deep Velvet Maroon** — `#5D101D`
**Material Property**: Luxurious velvet texture  
**Psychological Effect**: Soft, rich, warm, sophisticated  
**Usage**:
- Primary action buttons
- Heavy typography (headings, CTAs)
- Soft backgrounds for emphasis
- Card overlays and gradients

**Gradient**:
```css
background: linear-gradient(135deg, #5D101D 0%, #74382e 100%);
```

**Example**: "Sepete Ekle" buttons, primary CTA pills, card backgrounds

---

### 2. **Warm Beige/Cream** — `#FDFBF7`
**Material Property**: High-quality matte paper or warm architectural plaster  
**Psychological Effect**: Pristine, luxurious, inviting, timeless  
**Usage**:
- Primary background canvas
- Light accent elements
- Button backgrounds (secondary style)
- Card surfaces

**Texture Effect**: Subtle grain overlay to enhance paper-like feel
```css
background-image: 
  repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px),
  repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px);
```

**Example**: Page backgrounds, card surfaces, neutral spacers

---

### 3. **Liquid Chrome** — `#E8EAEF` to `#D4D8E0`
**Material Property**: High-gloss metallic gradient  
**Psychological Effect**: Futuristic, polished, sophisticated luxury  
**Usage**:
- Border accents and piping
- Icon highlights
- Button edges (chrome finish)
- Decorative elements

**Gradient**:
```css
background: linear-gradient(90deg, #E8EAEF 0%, #F5F7FA 50%, #D4D8E0 100%);
```

**Inset Shadow** (for high-gloss effect):
```css
box-shadow: 
  inset 0 1px 0 rgba(255, 255, 255, 0.8),
  inset 0 -1px 0 rgba(0, 0, 0, 0.1);
```

**Example**: Pill button borders, carousel navigation buttons, accent lines

---

## 📝 Typography System

### Serif Font: **Playfair Display**
**Usage**: Headings, titles, premium copy  
**Weights**: 600 (semibold), 700 (bold)  
**Letter Spacing**: `-0.02em` to `0.05em`  
**Effect**: Vintage magazine elegance, editorial prestige

```css
font-family: 'Playfair Display', serif;
font-weight: 600;
letter-spacing: -0.02em;
```

**Examples**:
- Section titles: `text-4xl md:text-5xl font-serif`
- Product names: `text-lg md:text-xl font-serif`
- Hero headline: `text-5xl md:text-8xl font-serif`

---

### Sans Font: **Lato**
**Usage**: Body text, UI labels, buttons, modern copy  
**Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold)  
**Letter Spacing**: `0.02em` to `0.1em` (increases for uppercase)  
**Effect**: Clean, geometric, futuristic readability

```css
font-family: 'Lato', sans-serif;
font-weight: 400;
letter-spacing: 0.02em;
```

**Examples**:
- Button text: `text-sm font-semibold uppercase tracking-widest`
- Body copy: `text-base font-light`
- Labels: `text-xs uppercase tracking-[0.2em]`

---

## 🔲 Shape Language

### **Pill Shapes** — `border-radius: 9999px`
**Usage**: All buttons, icon containers, small decorative elements  
**Psychology**: Softness, approachability, friendliness within luxury context  

```html
<!-- Primary CTA Button -->
<button class="pill-shape px-10 py-4 bg-maroon-900 text-beige-50">
  Keşfet
</button>

<!-- Icon Button -->
<button class="pill-shape p-3 bg-beige-50">
  <Heart size={18} />
</button>
```

---

### **Rounded Containers** — `border-radius: 1.5rem` (rounded-3xl)
**Usage**: Product cards, image containers, floating gallery cards  
**Psychology**: Modern luxury, approachable premium

```html
<!-- Product Card -->
<div class="rounded-3xl overflow-hidden floating-card">
  <div class="rounded-t-3xl overflow-hidden aspect-[3/4]">
    <img />
  </div>
  <div class="p-8">Content</div>
</div>
```

---

## 💫 Shadow & Depth System

### **Floating Gallery Shadow** (Primary Card Effect)
Creates the "hovering in a pristine gallery" aesthetic

```css
/* Default state */
box-shadow: 
  0 20px 60px rgba(93, 16, 29, 0.15),
  0 0 0 1px rgba(212, 216, 224, 0.3);

/* Hover state */
box-shadow: 
  0 40px 80px rgba(93, 16, 29, 0.2),
  0 0 0 1px rgba(212, 216, 224, 0.5);
```

**Effect**: Soft depth, pristine elevation, luxurious floating sensation

---

### **Chrome Inset Shadow** (High-Gloss Effect)
Mimics the polished, metallic sheen of chrome piping

```css
box-shadow: 
  inset 0 1px 0 rgba(255, 255, 255, 0.8),
  inset 0 -1px 0 rgba(0, 0, 0, 0.1);
```

**Usage**: Button surfaces, chrome-accented elements, polished finishes

---

## 🎬 Micro-Interactions

### **Hydraulic Transition** (Signature Hover Effect)
**Duration**: 0.6 seconds  
**Easing**: `cubic-bezier(0.34, 1.56, 0.64, 1)` (overshooting ease-out)  
**Effect**: Slow, smooth bounce with slight overshoot — feels "magnetic" and deliberate

```css
transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);

&:hover {
  transform: translateY(-8px);
}
```

**Psychology**: Heavy, weighted feeling of moving a hydraulic lift slowly and deliberately

---

### **Image Zoom** (Subtle Reveal)
**Duration**: 700ms  
**Transform**: `scale(1.1)` (10% zoom)  
**Effect**: Gentle reveal of product without jarring movement

```css
transition: transform 700ms ease-out;

img:hover {
  transform: scale(1.1);
}
```

---

### **Magnetic Scale** (Icon Button Hover)
**Duration**: 500ms  
**Transform**: `scale(1.05)` (5% growth)  
**Effect**: Small, responsive feedback indicating interactivity

```css
transition: transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1);

.btn-icon:hover {
  transform: scale(1.1);
}
```

---

### **Text Tracking Expand** (Letter-Spacing Growth)
**Duration**: 500ms  
**Transform**: Letter-spacing increases on hover  
**Effect**: Elegant, sophisticated reveal of text

```css
transition: letter-spacing 500ms cubic-bezier(0.34, 1.56, 0.64, 1);

button:hover {
  letter-spacing: 0.15em;
}
```

---

## 🎯 Button Styles

### **Primary Button** — Velvet Maroon Pill
```css
padding: 1rem 2.5rem;
border-radius: 9999px;
background: linear-gradient(135deg, #5D101D 0%, #74382e 100%);
color: #FDFBF7;
text-transform: uppercase;
letter-spacing: 0.1em;
box-shadow: 
  inset 0 1px 0 rgba(255, 255, 255, 0.15),
  0 8px 24px rgba(93, 16, 29, 0.2);
transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

&:hover {
  transform: translateY(-8px);
  box-shadow: 
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 12px 36px rgba(93, 16, 29, 0.3);
}
```

**Usage**: Main CTAs, "Sepete Ekle", primary actions

---

### **Secondary Button** — Beige with Maroon Border
```css
padding: 0.75rem 2rem;
border-radius: 9999px;
background: #FDFBF7;
color: #5D101D;
border: 2px solid #5D101D;
transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

&:hover {
  background: linear-gradient(135deg, #5D101D 0%, #74382e 100%);
  color: #FDFBF7;
  transform: translateY(-6px);
}
```

**Usage**: Explore links, secondary navigation, alternate actions

---

### **Icon Button** — Pill-Shaped Action
```css
width: 3rem;
height: 3rem;
border-radius: 9999px;
background: #FDFBF7;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);

&:hover {
  transform: scale(1.1);
  box-shadow: 0 8px 24px rgba(93, 16, 29, 0.15);
}
```

**Usage**: Heart (wishlist), Eye (quick view), carousel arrows

---

## 🎴 Card Components

### **Floating Gallery Card** (Product Card Standard)
```jsx
<div className="floating-card bg-white rounded-3xl overflow-hidden h-full flex flex-col">
  {/* IMAGE SECTION */}
  <div className="relative w-full aspect-[3/4] overflow-hidden bg-beige-100 rounded-t-3xl">
    <img 
      src={image} 
      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
    />
    
    {/* OVERLAY ON HOVER */}
    <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100" />
    
    {/* ACTION BUTTONS */}
    <button className="absolute top-4 left-4 p-3 pill-shape bg-beige-50 text-maroon-900">
      <Eye size={18} />
    </button>
    <button className={`absolute top-4 right-4 p-3 pill-shape transition-all ${isWishlisted ? 'bg-maroon-900 text-beige-50' : 'bg-beige-50 text-maroon-900'}`}>
      <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
    </button>
  </div>

  {/* PRODUCT INFO */}
  <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
    <div className="space-y-4">
      <p className="text-xs text-beige-600 uppercase tracking-[0.2em]">Category</p>
      <h4 className="font-serif font-semibold text-lg md:text-xl text-maroon-900">Product Name</h4>
      <p className="text-sm text-beige-600 font-light">Premium Quality</p>
    </div>

    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <span className="text-xl md:text-2xl font-serif font-semibold text-maroon-900">Price</span>
        <span className="text-xs text-maroon-900">★ Rating</span>
      </div>
      <button className="w-full pill-shape py-4 bg-gradient-velvet-maroon text-beige-50 font-semibold uppercase tracking-widest">
        Sepete Ekle
      </button>
    </div>
  </div>
</div>
```

---

## 📐 Layout Philosophy

### **Editorial/Asymmetrical Layout**
- Break away from rigid, uniform grids
- Vary card sizes or positions strategically
- Place text off-center for visual interest
- Use whitespace deliberately

### **Floating Gallery Effect**
- Cards appear to hover above the surface
- Large, soft shadows (not harsh)
- Ample whitespace between cards (`gap-8` to `gap-10`)
- Smooth hover transitions with elevation change

### **2001: A Space Odyssey Influence**
- Clean geometric lines
- Emphasis on proportion and balance
- Minimal, luxurious aesthetic
- Smooth, slow transitions (no snappy, digital blinks)

**Grid Example**:
```css
display: grid;
grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
gap: 2rem;
```

---

## 🎨 Implementation Checklist

### For Hero Section:
- [ ] Background uses `matte-paper` texture
- [ ] Asymmetrical text placement (bottom-left/bottom-right)
- [ ] Main image has `floating-card` shadow
- [ ] CTA button is pill-shaped with chrome border gradient
- [ ] Text has serif headings with maroon color
- [ ] Hover zooms image with 700ms transition
- [ ] Carousel has pill-shaped navigation buttons
- [ ] Pagination dots use chrome inset shadow

### For Product Cards:
- [ ] Card uses `floating-card` class with rounded-3xl
- [ ] Image container is rounded-t-3xl with aspect-[3/4]
- [ ] Image zooms 10% on hover (700ms)
- [ ] Action buttons (eye/heart) are pill-shaped
- [ ] Wishlist button toggles maroon background
- [ ] Product title uses serif font with maroon color
- [ ] Price uses serif font, larger size
- [ ] "Sepete Ekle" button uses velvet maroon gradient
- [ ] Entire card lifts on hover (-12px translateY)

### For Navigation/Headers:
- [ ] Background uses beige with subtle texture
- [ ] Text uses maroon for headings, beige-600 for labels
- [ ] All buttons follow pill-shape rule
- [ ] Hover states use hydraulic easing (0.6s)
- [ ] Chrome accents on borders or icon edges

### For Global Styling:
- [ ] Body background is `#FDFBF7` (beige-50)
- [ ] All text colors are either maroon-900 or beige-600
- [ ] Transitions use hydraulic easing as default
- [ ] No sharp corners (minimum 0.5rem radius)
- [ ] Shadows are soft and use maroon tint (not black)

---

## 🔗 Tailwind Integration

Use these custom color names throughout the project:
```javascript
colors: {
  maroon: {
    900: '#5D101D', // Primary
    800: '#5d2e26',
    700: '#74382e',
  },
  beige: {
    50: '#FDFBF7', // Primary
    100: '#F9F6F1',
    200: '#F0E9DF',
    600: '#a8905a',
  },
  chrome: {
    light: '#F5F7FA',
    50: '#E8EAEF',
    100: '#D4D8E0',
  }
}
```

---

## 📱 Responsive Breakpoints

- **Mobile-first** approach
- **sm** (640px): Tablet layout adjustments
- **md** (768px): Major layout changes (3-column grid → full width)
- **lg** (1024px): Desktop optimizations
- **xl** (1280px): Large display refinements

**Example**:
```jsx
// Mobile: 1 column
// Tablet: 2 columns
// Desktop: 3-4 columns
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
```

---

## ♿ Accessibility

- [ ] All buttons have `:focus-visible` outline (2px maroon)
- [ ] Icon buttons have `aria-label` attributes
- [ ] Color contrast meets WCAG AA standards
- [ ] Hover effects don't interfere with keyboard navigation
- [ ] Reduced motion media query respected for animations

---

## 🎭 Do's and Don'ts

### ✅ DO:
- Use soft, large shadows for depth
- Keep transitions slow (500ms-700ms minimum)
- Emphasize whitespace and breathing room
- Mix serif and sans fonts strategically
- Use maroon gradient buttons for primary actions
- Apply chrome accents sparingly for luxury feel

### ❌ DON'T:
- Use harsh, dark shadows (no black shadows!)
- Create snappy, quick animations
- Overcrowd the layout with elements
- Use bold, distressed, or grunge textures
- Apply chrome to everything (use sparingly)
- Mix warm and cool tones randomly
- Create hard edges or sharp corners

---

## 📊 File Structure

```
components/
  ├── Hero.tsx                    # Hero section with asymmetrical layout
  ├── ProductList.tsx             # Grid of floating cards
  ├── ProductCard.tsx             # Individual card component
  ├── Layout.tsx                  # Main layout with navigation
  
styles/
  ├── index.css                   # Global tailwind imports
  ├── design-system.css           # Design token definitions
  
index.html
  └── Tailwind config with maroon/beige/chrome colors
```

---

**Last Updated**: January 2026  
**Design System Version**: 1.0  
**Status**: Production Ready