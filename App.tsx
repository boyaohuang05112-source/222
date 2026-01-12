
import React, { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import ChefSprite from './components/ChefSprite';
import { PageId, Dish, Season } from './types';
import { DISHES, SEASONS } from './constants';

const SEASON_COLORS = [
  '#f16e3a', // Spring Orange/Red
  '#4facfe', // Summer Blue
  '#f09819', // Autumn Gold
  '#93a5cf', // Winter Blue/Grey
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(PageId.Landing);
  const [selectedDishDetail, setSelectedDishDetail] = useState<Dish>(DISHES[0]);
  const [activeMenuIndex, setActiveMenuIndex] = useState(0);
  const [isMenuInfoVisible, setIsMenuInfoVisible] = useState(false);
  const [activeSeasonIndex, setActiveSeasonIndex] = useState(0);
  const [activeBottomSection, setActiveBottomSection] = useState(0); // 0 = Our Cuisines, 1 = Premium Ingredients
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentPage(entry.target.id as PageId);
          }
        });
      },
      { threshold: 0.6 }
    );

    const sections = document.querySelectorAll('.scroll-snap-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Handle season navigation with arrow buttons
  const handlePreviousSeason = () => {
    setActiveSeasonIndex((prev) => (prev - 1 + SEASONS.length) % SEASONS.length);
  };

  const handleNextSeason = () => {
    setActiveSeasonIndex((prev) => (prev + 1) % SEASONS.length);
  };

  const navigateTo = (pageId: string) => {
    const el = document.getElementById(pageId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDishClick = (idx: number) => {
    if (activeMenuIndex === idx) {
      setIsMenuInfoVisible(!isMenuInfoVisible);
    } else {
      setActiveMenuIndex(idx);
      setIsMenuInfoVisible(true);
    }
  };

  return (
    <div className="relative paper-texture bg-[#F7F6F3] min-h-screen text-neutral-900 overflow-hidden">
      <Navigation />

      <div className="scroll-snap-container" ref={scrollContainerRef}>
        
        {/* Page 1: Landing */}
        <section id={PageId.Landing} className="scroll-snap-section flex flex-col items-center justify-center pt-24 pb-12 px-4 relative bg-[#F7F6F3]">
          <div className="flex flex-col items-center w-full max-w-5xl animate-in fade-in duration-1000 relative">
            <h1 className="text-5xl md:text-[80px] font-black text-[#f16e3a] tracking-[-0.03em] leading-none select-none uppercase text-center mb-4">
              DONDON
            </h1>
            
            <div className="relative flex items-center justify-center w-full py-6 z-10">
              <div className="relative p-2 bg-white border-[8px] border-[#d94a2e] shadow-2xl">
                <div className="w-[240px] md:w-[380px] aspect-square bg-[#eceae5] overflow-hidden flex items-center justify-center">
                  <img 
                    src="/fangzi.jpg" 
                    className="w-full h-full object-cover image-pixelated" 
                    alt="Isometric Pixel Cafe"
                  />
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-[80px] font-black text-[#f16e3a] tracking-[-0.03em] leading-none select-none uppercase text-center mt-4">
              VAUXHALL
            </h1>
            
            <p className="text-lg md:text-2xl font-bold text-neutral-700 text-center mt-6 max-w-2xl italic">
              Clean, powerful Asian comfort food
            </p>
            <p className="text-sm md:text-base text-neutral-600 text-center mt-3 max-w-xl">
              Authentic flavors for modern lifestyle
            </p>
            
            <button 
              onClick={() => navigateTo(PageId.ImmersiveBg)}
              className="mt-12 px-10 py-3 bg-[#333] text-white font-bold text-[11px] uppercase tracking-[0.3em] rounded-full hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-xl border border-white/10"
            >
              WALK IN
            </button>
          </div>
        </section>

        {/* Page 2: Immersive Background */}
        <section id={PageId.ImmersiveBg} className="scroll-snap-section flex flex-col items-center justify-center relative overflow-hidden bg-[#F7F6F3] px-6 pt-24">
          {/* Background Image with Animation */}
          <div className={`absolute bottom-0 left-0 right-0 flex items-end justify-center pointer-events-none transition-all duration-[1200ms] cubic-bezier(0.34, 1.56, 0.64, 1) transform ${currentPage === PageId.ImmersiveBg ? 'scale-100 opacity-50 translate-y-[30%]' : 'scale-50 opacity-0 translate-y-[100%]'}`}>
            <img 
              src="/bange-copy.png" 
              className="w-full max-w-3xl h-auto object-contain image-pixelated" 
              alt="Background"
            />
          </div>
          <div className="relative z-20 text-center max-w-6xl animate-in fade-in duration-2000 mt-[-280px] md:mt-[-350px]">
             <h2 className="text-3xl md:text-5xl font-bold text-[#f16e3a] tracking-tight mb-3 text-center">Each dish is crafted with</h2>
             <p className="text-lg md:text-xl text-neutral-700 mb-4 text-center max-w-3xl mx-auto italic font-medium">
               fresh, clean and nutritious ingredients.
             </p>
             <h3 className="text-5xl md:text-7xl font-black text-[#f16e3a] tracking-tighter uppercase leading-none text-center mb-4">PATIENCE, FOCUS & CLARITY</h3>
             <p className="text-base md:text-lg text-neutral-600 text-center max-w-2xl mx-auto font-semibold">
               Power your day, work, study, London life?
             </p>
          </div>
        </section>

        {/* Page 3: About Intro */}
        <section id={PageId.AboutIntro} className="scroll-snap-section flex flex-col items-center justify-center relative overflow-hidden bg-[#F7F6F3] px-6 text-center">
          <div className="relative z-10 flex flex-col items-center w-full max-w-6xl animate-in fade-in duration-1000">
            <h2 className="text-6xl md:text-[100px] font-black text-[#f16e3a] tracking-tighter leading-[0.85] uppercase mb-8">ABOUT DONDON</h2>
            <div className="w-[260px] md:w-[420px] aspect-[16/9] bg-white p-1 shadow-xl">
              <img src="/picture.png" className="w-full h-full object-cover grayscale-[20%]" alt="Chefs at work" />
            </div>
            <button onClick={() => navigateTo(PageId.ChefPopOut)} className="mt-12 px-10 py-2 bg-[#424242] text-white font-bold text-xs uppercase tracking-[0.2em] rounded-lg shadow-md">LEARN MORE</button>
          </div>
        </section>

        {/* Page 4: Chef Popout */}
        <section id={PageId.ChefPopOut} className="scroll-snap-section flex flex-col items-center justify-center relative overflow-hidden bg-[#F7F6F3] text-center pt-24">
          <div className="relative z-10 flex flex-col items-center w-full max-w-6xl">
            <h2 className="text-5xl md:text-[90px] font-black text-[#f16e3a] tracking-tight uppercase leading-none mb-[-60px] md:mb-[-80px] relative z-20">WELCOME TO DONDON</h2>
            <div className={`relative flex flex-col items-center justify-center transition-all duration-[1200ms] cubic-bezier(0.34, 1.56, 0.64, 1) transform ${currentPage === PageId.ChefPopOut ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-40'}`}>
              <img 
                src="/chef.png" 
                className="w-auto h-[550px] md:h-[700px] object-contain image-pixelated" 
                alt="Chef"
              />
            </div>
            <div className="mt-6 md:mt-8 relative z-20 w-full px-4">
              <div className="flex items-center justify-center gap-1.5 md:gap-2 flex-nowrap overflow-x-auto pb-2">
                <span className="text-[10px] md:text-xs text-neutral-500 uppercase tracking-wide font-medium whitespace-nowrap shrink-0">
                  Authentic flavors from
                </span>
                {['Chinese', 'Japanese', 'Korean', 'Malaysia', 'Indian', 'Vietnamese'].map((cuisine, index) => (
                  <React.Fragment key={index}>
                    <div
                      className="px-2 md:px-3 py-1 md:py-1.5 bg-white/90 border-2 border-[#f16e3a]/50 rounded-md shadow-sm hover:bg-[#f16e3a]/15 hover:border-[#f16e3a] hover:scale-105 transition-all duration-300 cursor-default shrink-0"
                    >
                      <span className="text-[10px] md:text-xs font-bold text-[#f16e3a] uppercase tracking-wide whitespace-nowrap">
                        {cuisine}
                      </span>
                    </div>
                    {index === 5 && (
                      <span className="text-[10px] md:text-xs text-neutral-500 uppercase tracking-wide font-medium whitespace-nowrap shrink-0">
                        cuisines
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Page 5: Our Story (Scaled down and centered) */}
        <section id={PageId.ChefIdle} className="scroll-snap-section flex flex-col items-center justify-center py-12 md:py-16 bg-[#F7F6F3] text-center px-6">
          <div className="max-w-7xl w-full flex flex-col items-center scale-90 md:scale-75 origin-center">
            <h2 className="text-7xl md:text-[120px] font-black text-[#f16e3a] tracking-tight leading-none mb-8 uppercase">OUR STORY</h2>
            <p className="text-xl md:text-[28px] font-bold text-[#f16e3a] text-center max-w-4xl leading-snug mb-16">
              Dondon started on Miles Street, our very <br className="hidden md:block"/>
              first shop, inspired by the everyday flavors we grew up with.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mb-12">
              <div className="aspect-[1.4/1] rounded-[24px] overflow-hidden shadow-sm">
                <img src="/vauxhall.jpg" className="w-full h-full object-cover" alt="Vauxhall London Skyline"/>
              </div>
              <div className="aspect-[1.4/1] bg-[#f16e3a] rounded-[24px] flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="mb-4">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="image-pixelated opacity-90"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                </div>
                <h4 className="pixel-font text-3xl mb-3 font-bold uppercase tracking-tight">Crafted for Flavor</h4>
                <p className="text-[12px] font-bold leading-relaxed max-w-[280px] uppercase opacity-90">From tender beef donburi to crispy pineapple buns, we bring comfort in every bite.</p>
              </div>
              <div className="aspect-[1.4/1] rounded-[24px] overflow-hidden shadow-sm">
                <img src="/yu.jpg" className="w-full h-full object-cover" alt="Slicing Fish"/>
              </div>

              <div className="aspect-[1.4/1] bg-[#f16e3a] rounded-[24px] flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="mb-4">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="image-pixelated opacity-90"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <h4 className="pixel-font text-3xl mb-3 font-bold uppercase tracking-tight">Why Vauxhall?</h4>
                <p className="text-[12px] font-bold leading-relaxed max-w-[280px] uppercase opacity-90">Our first shop is in the heart of Vauxhall — a vibrant neighborhood full of energy and creativity.</p>
              </div>
              <div className="aspect-[1.4/1] rounded-[24px] overflow-hidden shadow-sm">
                <img src="/日料.jpg" className="w-full h-full object-cover" alt="Japanese Style Interior"/>
              </div>
              <div className="aspect-[1.4/1] bg-[#f16e3a] rounded-[24px] flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="mb-4">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="image-pixelated opacity-90"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                </div>
                <h4 className="pixel-font text-3xl mb-3 font-bold uppercase tracking-tight">FRESH EVERY DAY</h4>
                <p className="text-[12px] font-bold leading-relaxed max-w-[280px] uppercase opacity-90">No shortcuts, no preservatives — just honest flavors prepared with care.</p>
              </div>
            </div>

            {/* Bottom sections with sliding navigation */}
            <div className="relative w-full max-w-5xl mt-8">
              {/* Navigation Buttons */}
              <button
                onClick={() => setActiveBottomSection((prev) => (prev - 1 + 2) % 2)}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 md:-translate-x-16 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg border-2 border-[#f16e3a]/30 hover:border-[#f16e3a] hover:bg-[#f16e3a]/10 transition-all duration-300 flex items-center justify-center group"
                aria-label="Previous section"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#f16e3a] group-hover:text-[#f16e3a]">
                  <path d="M15 18l-6-6 6-6"/>
                </svg>
              </button>
              
              <button
                onClick={() => setActiveBottomSection((prev) => (prev + 1) % 2)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 md:translate-x-16 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg border-2 border-[#f16e3a]/30 hover:border-[#f16e3a] hover:bg-[#f16e3a]/10 transition-all duration-300 flex items-center justify-center group"
                aria-label="Next section"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#f16e3a] group-hover:text-[#f16e3a]">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>

              {/* Sliding Container */}
              <div className="relative overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${activeBottomSection * 100}%)` }}
                >
                  {/* Section 1: Our Cuisines */}
                  <div className="min-w-full bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-neutral-100">
                    <h3 className="text-2xl md:text-3xl font-black text-[#f16e3a] mb-4 text-center uppercase tracking-tight">Our Cuisines</h3>
                    <p className="text-base md:text-lg text-neutral-700 text-center mb-4">
                      Authentic flavors from across Asia
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                      {['Chinese', 'Japanese', 'Korean', 'Malaysia', 'Indian', 'Vietnamese'].map((cuisine) => (
                        <span key={cuisine} className="px-4 py-2 bg-[#f16e3a]/10 text-[#f16e3a] font-bold text-sm uppercase tracking-wide rounded-full border border-[#f16e3a]/20 hover:bg-[#f16e3a]/20 transition-all">
                          {cuisine}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Section 2: Premium Ingredients */}
                  <div className="min-w-full bg-gradient-to-br from-neutral-50 to-neutral-100 p-6 md:p-8 rounded-2xl border-2 border-[#f16e3a]/20 shadow-lg">
                    <h4 className="text-xl md:text-2xl font-black text-[#f16e3a] mb-4 text-center uppercase tracking-tight">Premium Ingredients</h4>
                    <p className="text-xs md:text-sm text-neutral-700 text-center leading-relaxed font-medium">
                      82% milk fat butter • Free range eggs • Iberico pork • Grass-fed beef • Wholemeal • Organic flour • Free range poultry • Organic milk • Olive oil where possible • Fermentation • Fortified
                    </p>
                  </div>
                </div>
              </div>

              {/* Indicator Dots */}
              <div className="flex justify-center gap-2 mt-4">
                <button
                  onClick={() => setActiveBottomSection(0)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeBottomSection === 0 ? 'bg-[#f16e3a] w-8' : 'bg-[#f16e3a]/30'
                  }`}
                  aria-label="Go to Our Cuisines"
                />
                <button
                  onClick={() => setActiveBottomSection(1)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeBottomSection === 1 ? 'bg-[#f16e3a] w-8' : 'bg-[#f16e3a]/30'
                  }`}
                  aria-label="Go to Premium Ingredients"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Page 6: Menu Entrance */}
        <section id={PageId.MenuEntrance} className="scroll-snap-section flex items-center justify-center p-8 bg-[#F7F6F3]">
           <div className="relative w-full max-w-7xl aspect-video bg-[#b08968] rounded-xl shadow-2xl border-[8px] border-[#8b5e3c] overflow-hidden flex flex-col">
             <img src="/diliuye.png" className="absolute inset-0 w-full h-full object-cover" alt="Menu Background" />
             <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-16">
                <button onClick={() => navigateTo(PageId.MenuList)} className="px-12 py-3 bg-[#3d3d3d] text-white font-black text-xl uppercase tracking-[0.2em] rounded-lg shadow-xl">CHECK MENU</button>
             </div>
           </div>
        </section>

        {/* Page 7: Menu List */}
        <section id={PageId.MenuList} className="scroll-snap-section flex flex-col bg-[#F7F6F3] relative overflow-hidden h-screen">
          <div className="absolute top-16 left-16 z-10">
            <h2 className="text-[100px] md:text-[140px] font-black text-[#f16e3a] leading-none select-none tracking-tighter uppercase opacity-90">
              MENU
            </h2>
          </div>

          <div className="flex-1 flex items-center justify-center h-full">
            <div className="relative w-full h-full flex items-center justify-center scale-75 md:scale-90 origin-center">
               <div className="relative flex h-[70%] w-full max-w-6xl items-center justify-center" style={{ perspective: '3000px' }}>
                 {DISHES.map((dish, idx) => {
                   const isActive = idx === activeMenuIndex;
                   const xOffset = (idx - activeMenuIndex) * 280;
                   const yOffset = (idx - activeMenuIndex) * -70;
                   const zOffset = (idx - activeMenuIndex) * -120;
                   
                   return (
                     <div 
                       key={dish.id}
                       onClick={() => handleDishClick(idx)}
                       className={`absolute transition-all duration-700 cursor-pointer w-[380px] aspect-square
                         ${isActive ? 'z-40' : idx < activeMenuIndex ? 'z-10 opacity-30 grayscale' : 'z-30 opacity-70'}
                       `}
                       style={{
                         transform: `translateX(${xOffset}px) translateY(${yOffset}px) translateZ(${zOffset}px) rotateY(-40deg) rotateX(12deg) skewY(-12deg)`,
                         pointerEvents: Math.abs(idx - activeMenuIndex) > 1 && !isActive ? 'none' : 'auto'
                       }}
                     >
                       <div className={`w-full h-full border-[14px] bg-white shadow-[30px_50px_70px_-15px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-500
                         ${isActive ? 'border-[#f16e3a]' : 'border-neutral-200 hover:border-[#f16e3a]/40'}`}>
                          <img 
                            src={dish.image} 
                            className="w-full h-full object-cover transition-transform duration-700 image-pixelated" 
                            alt={dish.name} 
                            style={{ filter: isActive ? 'none' : 'brightness(0.8)' }}
                          />
                       </div>

                       {isActive && isMenuInfoVisible && (
                         <div className="absolute top-[-180px] left-[5%] z-50 animate-in slide-in-from-bottom-8 fade-in duration-500 pointer-events-auto">
                            <svg className="absolute top-[140px] left-[80%] w-[120px] h-[160px] pointer-events-none" viewBox="0 0 100 100">
                               <path d="M 0 0 C 50 20, 80 50, 100 100" fill="none" stroke="#f16e3a" strokeWidth="2.5" className="opacity-80" />
                            </svg>

                            <div className="bg-[#f16e3a] text-white p-7 rounded-[32px] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.4)] relative min-w-[320px] transform rotate-1 border border-white/20">
                               <h3 className="text-3xl font-black mb-4 tracking-tight uppercase italic">{dish.name}</h3>
                               <div className="space-y-1.5 opacity-95 text-[11px] font-bold uppercase tracking-widest mb-8 pixel-font leading-relaxed">
                                 {dish.stats?.map(stat => (
                                   <p key={stat.label}>{stat.label}: {stat.value}</p>
                                 ))}
                               </div>
                               
                               <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedDishDetail(dish);
                                    navigateTo(PageId.DishDetail);
                                  }}
                                  className="px-8 py-2.5 bg-[#444] text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-black transition-all hover:scale-105 shadow-xl border border-white/10"
                               >
                                  CHECK MENU
                                </button>
                            </div>
                         </div>
                       )}
                     </div>
                   );
                 })}
               </div>
            </div>
          </div>
          
          <div className="absolute bottom-16 right-24 flex items-center gap-6 text-[11px] font-black text-[#f16e3a] uppercase tracking-[0.6em]">
             <span className="opacity-40">SCROLL TO BROWSE</span>
             <div className="w-16 h-[1.5px] bg-[#f16e3a]/40" />
          </div>
          <div className="absolute bottom-16 left-24 max-w-xs">
            <p className="text-[10px] text-neutral-600 font-medium leading-relaxed opacity-80">
              Each dish is crafted with fresh, clean and nutritious ingredients
            </p>
          </div>
        </section>

        {/* Page 8: Dish Detail */}
        <section id={PageId.DishDetail} className="scroll-snap-section flex flex-col items-center justify-center relative bg-[#F7F6F3] p-16 overflow-hidden">
          <h2 className="absolute top-20 left-1/2 -translate-x-1/2 text-[100px] font-black text-[#f16e3a] uppercase tracking-tighter leading-none select-none z-0 text-center w-full">
            {selectedDishDetail.name}
          </h2>

          <div className="relative w-full max-w-7xl mt-32 flex flex-col lg:flex-row items-center justify-between gap-10 z-10">
            <div className="relative w-full max-w-lg">
               <div className="bg-white border-[1px] border-black/10 rounded-[32px] overflow-hidden shadow-2xl">
                 <div className="p-10 space-y-8">
                    <h3 className="pixel-font text-5xl font-black text-neutral-800 uppercase italic">{selectedDishDetail.name}</h3>
                    <div className="flex flex-col gap-2">
                      {selectedDishDetail.ingredients.map(ing => (
                        <p key={ing} className="pixel-font text-2xl text-neutral-600 tracking-tight uppercase">• {ing}</p>
                      ))}
                    </div>
                    <p className="text-[16px] font-bold text-neutral-500 leading-relaxed max-w-sm uppercase tracking-tight mb-4">{selectedDishDetail.story}</p>
                    <div className="pt-4 border-t border-neutral-200">
                      <p className="text-[12px] text-neutral-600 leading-relaxed italic">
                        Each dish is crafted with fresh, clean and nutritious ingredients.
                      </p>
                    </div>
                 </div>
               </div>
            </div>
            <div className="relative group">
              <img src={selectedDishDetail.image} className="w-[500px] h-[500px] object-cover rounded-full border-[12px] border-white shadow-3xl relative z-20" alt={selectedDishDetail.name} />
            </div>
          </div>
          <button onClick={() => navigateTo(PageId.SeasonalMap)} className="absolute bottom-16 right-16 px-12 py-3 bg-neutral-900 text-white rounded-full text-[11px] font-black uppercase tracking-[0.3em] hover:scale-105 shadow-xl">DISCOVER SEASONAL FLAVORS</button>
        </section>

        {/* Page 9: Seasonal Map */}
        <section id={PageId.SeasonalMap} className="scroll-snap-section flex flex-col items-center justify-center relative bg-[#F7F6F3] overflow-hidden p-8">
          <div className="relative z-20 w-full flex flex-col items-center justify-center h-full scale-60 md:scale-70 origin-center">
            <h2 className="text-[100px] md:text-[140px] font-black leading-none uppercase transition-colors duration-700 mb-6 z-20 tracking-tighter" style={{ color: SEASON_COLORS[activeSeasonIndex] }}>
              {SEASONS[activeSeasonIndex].name}
            </h2>

            <div className="relative w-full max-w-5xl flex items-center justify-center my-8">
              {/* Left Arrow Button */}
              <button
                onClick={handlePreviousSeason}
                className="absolute left-4 md:left-8 z-30 w-12 h-12 md:w-16 md:h-16 bg-[#f16e3a] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#d94a2e] transition-all hover:scale-110 active:scale-95"
                aria-label="Previous season"
              >
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Season Content - Centered */}
              <div className="flex flex-col items-center justify-center transition-all duration-500 ease-in-out">
                <div className="relative group">
                  <div className="w-[240px] md:w-[380px] aspect-square bg-white p-4 shadow-3xl overflow-hidden relative border-[10px] border-neutral-50 rounded-2xl">
                    <img 
                      src={SEASONS[activeSeasonIndex].mapImage} 
                      className="w-full h-full object-cover image-pixelated" 
                      alt={SEASONS[activeSeasonIndex].name}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.parentElement!.style.backgroundColor = '#e5e5e5';
                      }}
                    />
                  </div>
                  
                  <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 bg-[#f16e3a] text-white p-5 rounded-[20px] shadow-2xl min-w-[260px] text-center animate-in fade-in slide-in-from-top-4 duration-700">
                    <h4 className="text-xl font-black uppercase italic mb-2">{SEASONS[activeSeasonIndex].specialty}</h4>
                    <p className="text-[9px] font-bold tracking-widest uppercase opacity-90">Seasonal Highlight • Freshly Prepared</p>
                  </div>
                </div>
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNextSeason}
                className="absolute right-4 md:right-8 z-30 w-12 h-12 md:w-16 md:h-16 bg-[#f16e3a] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#d94a2e] transition-all hover:scale-110 active:scale-95"
                aria-label="Next season"
              >
                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="mt-6 mb-6">
              <button onClick={() => navigateTo(PageId.SeasonalShowcase)} className="px-12 py-3 bg-[#333] text-white font-black text-xs uppercase tracking-[0.3em] rounded-full shadow-2xl hover:bg-black transition-all">
                TASTE THE SEASON
              </button>
            </div>
          </div>
        </section>

        {/* Page 10: Seasonal Showcase */}
        <section id={PageId.SeasonalShowcase} className="scroll-snap-section flex flex-col items-center justify-center bg-[#F7F6F3] p-16 overflow-hidden relative">
          <div className="absolute top-20 w-full px-16 flex justify-center items-center z-10">
            <h2 className="text-[60px] md:text-[90px] font-black text-[#f16e3a] leading-none uppercase tracking-tighter italic text-center">Limited Edition</h2>
          </div>
          <div className="animate-in fade-in duration-1000 mt-24 md:mt-32">
            <img src="/bun.png" className="w-[500px] h-[500px] object-cover border-[18px] border-white shadow-3xl image-pixelated transition-transform duration-1000 hover:scale-105" alt="Limited Edition" />
          </div>
          <button onClick={() => navigateTo(PageId.Landing)} className="mt-16 px-12 py-4 bg-[#3d3d3d] text-white font-black text-xs uppercase tracking-[0.4em] rounded-full hover:bg-black transition-all">BACK TO ENTRANCE</button>
        </section>

        {/* Page 11: Contact Us */}
        <section id={PageId.ContactUs} className="scroll-snap-section flex flex-col items-center justify-center bg-[#F7F6F3] p-16 overflow-hidden relative">
          <div className="relative z-10 flex flex-col items-center w-full max-w-4xl text-center">
            <h2 className="text-5xl md:text-[90px] font-black text-[#f16e3a] tracking-tight uppercase leading-none mb-12">CONTACT US</h2>
            <div className="space-y-8 w-full">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-neutral-100">
                <h3 className="text-2xl md:text-3xl font-black text-[#f16e3a] mb-4 uppercase">Get in Touch</h3>
                <p className="text-lg text-neutral-700 mb-6">We'd love to hear from you. Reach out to us through any of the channels below.</p>
                <div className="space-y-4 text-left">
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">📍</div>
                    <div>
                      <p className="font-bold text-neutral-900 uppercase text-sm tracking-wide">Location</p>
                      <p className="text-neutral-600">Miles Street, Vauxhall, London</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">📧</div>
                    <div>
                      <p className="font-bold text-neutral-900 uppercase text-sm tracking-wide">Email</p>
                      <p className="text-neutral-600">hello@dondonvauxhall.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">📱</div>
                    <div>
                      <p className="font-bold text-neutral-900 uppercase text-sm tracking-wide">Phone</p>
                      <p className="text-neutral-600">+44 20 XXXX XXXX</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={() => navigateTo(PageId.Landing)} className="mt-12 px-12 py-4 bg-[#3d3d3d] text-white font-black text-xs uppercase tracking-[0.4em] rounded-full hover:bg-black transition-all">BACK TO HOME</button>
          </div>
        </section>

        {/* Page 12: Stay Tuned */}
        <section id={PageId.StayTuned} className="scroll-snap-section flex flex-col items-center justify-center bg-[#F7F6F3] p-16 overflow-hidden relative">
          <div className="relative z-10 flex flex-col items-center w-full max-w-4xl text-center">
            <h2 className="text-5xl md:text-[90px] font-black text-[#f16e3a] tracking-tight uppercase leading-none mb-12">STAY TUNED</h2>
            <div className="space-y-8 w-full">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-neutral-100">
                <h3 className="text-2xl md:text-3xl font-black text-[#f16e3a] mb-4 uppercase">Join Our Community</h3>
                <p className="text-lg text-neutral-700 mb-6">Be the first to know about new dishes, seasonal specials, and exclusive events.</p>
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 px-6 py-4 border-2 border-neutral-200 rounded-full focus:outline-none focus:border-[#f16e3a] transition-all"
                    />
                    <button className="px-8 py-4 bg-[#f16e3a] text-white font-black text-xs uppercase tracking-[0.3em] rounded-full hover:bg-[#d94a2e] transition-all">
                      SUBSCRIBE
                    </button>
                  </div>
                  <div className="flex justify-center gap-6 pt-4">
                    <a href="#" className="text-3xl hover:text-[#f16e3a] transition-colors">📘</a>
                    <a href="#" className="text-3xl hover:text-[#f16e3a] transition-colors">📷</a>
                    <a href="#" className="text-3xl hover:text-[#f16e3a] transition-colors">🐦</a>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={() => navigateTo(PageId.Landing)} className="mt-12 px-12 py-4 bg-[#3d3d3d] text-white font-black text-xs uppercase tracking-[0.4em] rounded-full hover:bg-black transition-all">BACK TO HOME</button>
          </div>
        </section>

      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .image-pixelated { image-rendering: pixelated; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-in { animation: fadeIn 0.6s ease-out; }
      `}</style>
    </div>
  );
};

export default App;
