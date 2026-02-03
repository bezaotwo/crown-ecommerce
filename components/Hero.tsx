import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MAIN_FEATURE = {
    id: 1,
    image: 'https://images.unsplash.com/photo-1580657018950-c7f7d6a6d990?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'SS/26 Koleksiyonu',
    subtitle: 'Modern çağ için lüks yeniden tanımlanıyor.',
    link: '/category/men'
};

const CAROUSEL_SLIDES = [
  {
    id: 1,
    image: 'yeni-gelenler.jpeg',
    title: 'Yeni Gelenler',
    subtitle: 'Sezonun en taze görünümleri',
    link: '/products'
  },
  {
    id: 2,
    image: '/luks-aksesuar.jpeg',
    title: 'Aksesuarlar',
    subtitle: 'Mükemmel tamamlayıcı dokunuşlar',
    link: '/category/bags'
  },
  {
      id: 3,
      image: '/erkek-modasi.jpeg',
      title: 'Erkek Modası',
      subtitle: 'Sofistike stil',
      link: '/category/men'
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === CAROUSEL_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col md:flex-row w-full h-auto md:h-screen bg-beige-50 matte-paper">
      
      {/* SECTION A: Main Feature (Editorial Layout - 60%) */}
      <div className="relative w-full md:w-3/5 h-[70vh] md:h-full group overflow-hidden order-1">
         <div className="absolute inset-0">
             <img 
                src={MAIN_FEATURE.image} 
                alt={MAIN_FEATURE.title} 
                className="w-full h-full object-cover transition-all duration-[1800ms] group-hover:scale-[1.08]"
             />
             {/* Soft overlay for text readability */}
             <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent group-hover:from-black/30 group-hover:via-black/10 transition-colors duration-700" /> 
         </div>
         
         {/* Asymmetrical text placement */}
         <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-20 pb-16 md:pb-20 text-white z-10">
             <div className="max-w-2xl">
               <span className="text-xs md:text-sm font-light tracking-[0.3em] uppercase mb-6 block opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                   {MAIN_FEATURE.subtitle}
               </span>
               <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-semibold mb-12 leading-tight transition-all duration-700 group-hover:tracking-wider">
                   {MAIN_FEATURE.title}
               </h2>
               
               {/* Pill-shaped CTA with smooth hover animation */}
               <Link 
                  to={MAIN_FEATURE.link}
                  className="inline-flex items-center gap-4 bg-beige-50 text-maroon-900 px-10 py-4 !rounded-full overflow-hidden relative font-serif text-sm font-semibold uppercase tracking-widest hover:text-maroon-900 hover:bg-gray-100 transition-all duration-500 ease-out group/btn shadow-floating hover:shadow-floating-lg hover:scale-105 effect-gloss-surface"
                  style={{
                    boxShadow: '0 20px 60px rgba(93, 16, 29, 0.15), 0 0 0 1px rgba(212, 216, 224, 0.3)'
                  }}
               >
                   <span className="transition-all duration-700 ease-out group-hover/btn:tracking-[0.35em]">Keşfet</span>
                   <ArrowRight size={18} className="transition-transform duration-500 ease-out group-hover/btn:translate-x-2" />
               </Link>
             </div>
         </div>
      </div>

      {/* SECTION B: Carousel (Floating Gallery - 40%) */}
      <div className="relative w-full md:w-2/5 h-[50vh] md:h-full velvet-maroon overflow-hidden order-2">
          <div className="relative h-full overflow-hidden">
               {CAROUSEL_SLIDES.map((slide, index) => (
                   <div 
                        key={slide.id}
                        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out transform ${
                            index === currentSlide ? 'translate-x-0 opacity-100' : 
                            index < currentSlide ? '-translate-x-full opacity-0' : 'translate-x-full opacity-0'
                        }`}
                   >
                       <img 
                           src={slide.image} 
                           alt={slide.title}
                           className="w-full h-full object-cover opacity-50 mix-blend-screen transition-all duration-700"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-900/50 to-transparent" />
                       
                       {/* Floating card aesthetic within carousel */}
                       <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-8 z-10 py-12">
                           <div className="floating-card bg-beige-50/5 backdrop-blur-md rounded-2xl p-8 md:p-10 border border-beige-50/20">
                             <h3 className="text-2xl md:text-3xl font-serif font-semibold mb-3 text-white transition-all duration-700 drop-shadow-lg">{slide.title}</h3>
                             <p className="text-beige-200 font-light mb-8 text-xs md:text-sm tracking-wide opacity-90">{slide.subtitle}</p>
                             <Link 
                                  to={slide.link}
                                  className="inline-flex pill-shape px-7 py-3 text-xs uppercase tracking-widest font-semibold transition-all duration-700 hover:scale-105"
                                  style={{
                                    background: 'linear-gradient(135deg, #E8EAEF 0%, #F5F7FA 50%, #D4D8E0 100%)',
                                    color: '#5D101D',
                                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 24px rgba(93, 16, 29, 0.2)'
                                  }}
                             >
                                 İncele
                             </Link>
                           </div>
                       </div>
                   </div>
               ))}

               {/* Navigation Arrows - Pill-shaped with chrome styling */}
               <button 
                   onClick={prevSlide}
                   className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 p-3 md:p-4 pill-shape text-beige-50 transition-all duration-600 z-20 hover:scale-110 active:scale-95 hydraulic-hover"
                   style={{
                     background: 'rgba(248, 250, 251, 0.1)',
                     border: '2px solid rgba(248, 250, 251, 0.3)',
                     backdropFilter: 'blur(10px)'
                   }}
                   aria-label="Previous slide"
               >
                   <ChevronLeft size={24} />
               </button>
               <button 
                   onClick={nextSlide}
                   className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 p-3 md:p-4 pill-shape text-beige-50 transition-all duration-600 z-20 hover:scale-110 active:scale-95 hydraulic-hover"
                   style={{
                     background: 'rgba(248, 250, 251, 0.1)',
                     border: '2px solid rgba(248, 250, 251, 0.3)',
                     backdropFilter: 'blur(10px)'
                   }}
                   aria-label="Next slide"
               >
                   <ChevronRight size={24} />
               </button>

               {/* Pagination Dots - Tubular chrome effect */}
               <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                   {CAROUSEL_SLIDES.map((_, idx) => (
                       <button
                          key={idx}
                          onClick={() => setCurrentSlide(idx)}
                          className={`pill-shape transition-all duration-500 hover:bg-beige-50 ${
                              currentSlide === idx 
                                ? 'w-8 h-2.5 bg-beige-50 shadow-floating' 
                                : 'w-2.5 h-2.5 bg-beige-50/40'
                          }`}
                          style={{
                            boxShadow: currentSlide === idx ? 'inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 4px 12px rgba(93, 16, 29, 0.15)' : 'none'
                          }}
                          aria-label={`Go to slide ${idx + 1}`}
                       />
                   ))}
               </div>
          </div>
      </div>

    </div>
  );
};

export default Hero;