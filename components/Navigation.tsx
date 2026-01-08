
import React, { useState, useEffect } from 'react';
import { PageId } from '../types';

const Navigation: React.FC = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    // We listen to the scroll-snap-container instead of window because 
    // the layout uses a custom scroll container.
    const container = document.querySelector('.scroll-snap-container');
    if (!container) return;

    const handleScroll = () => {
      setScrollPosition(container.scrollTop);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Calculate dynamic styles based on scroll depth
  const threshold = 300;
  const ratio = Math.min(scrollPosition / threshold, 1);
  
  const blurValue = ratio * 12; // Max 12px blur
  const bgOpacity = ratio * 0.4; // Subtle background overlay
  
  // Thinner vertical padding to create more space between nav and content
  const paddingValue = 24 - (ratio * 12); 

  return (
    <nav 
      className="fixed top-0 left-0 w-full z-50 pointer-events-none transition-all duration-700 ease-out"
      style={{
        paddingTop: '1rem', // Reduced safe area to move it higher
      }}
    >
      <div 
        className="mx-auto w-[90%] max-w-7xl rounded-full flex justify-between items-center px-10 transition-all duration-700 ease-out pointer-events-auto border border-transparent"
        style={{
          backgroundColor: `rgba(255, 255, 255, ${bgOpacity})`,
          backdropFilter: `blur(${blurValue}px)`,
          WebkitBackdropFilter: `blur(${blurValue}px)`,
          paddingTop: `${paddingValue}px`,
          paddingBottom: `${paddingValue}px`,
          borderColor: ratio > 0.1 ? 'rgba(0,0,0,0.03)' : 'transparent',
          boxShadow: ratio > 0.1 ? `0 10px 40px -10px rgba(0,0,0,${ratio * 0.04})` : 'none',
        }}
      >
        {/* Left side links */}
        <div className="flex gap-10 text-[9px] font-bold tracking-[0.3em] text-neutral-800 uppercase">
          <button onClick={() => scrollTo(PageId.Landing)} className="hover:text-orange-500 transition-all duration-300">HOME</button>
          <button onClick={() => scrollTo(PageId.ChefIdle)} className="hover:text-orange-500 transition-all duration-300">ABOUT</button>
          <button onClick={() => scrollTo(PageId.MenuEntrance)} className="hover:text-orange-500 transition-all duration-300">MENU</button>
          <button onClick={() => scrollTo(PageId.SeasonalMap)} className="hover:text-orange-500 transition-all duration-300">SEASONAL</button>
        </div>
        
        {/* Center Logo - Significantly smaller to match text height feel */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 w-8 h-8 border-[1px] border-neutral-900 rounded-full flex items-center justify-center bg-transparent cursor-pointer group hover:border-orange-500 transition-all duration-500" 
          onClick={() => scrollTo(PageId.Landing)}
          style={{
            transform: `translateX(-50%) scale(${1 - (ratio * 0.05)})`
          }}
        >
          <svg 
            viewBox="0 0 100 100" 
            className="w-[75%] h-[75%] text-neutral-900 group-hover:text-orange-500 transition-colors"
            fill="currentColor"
          >
            {/* Main Grid Structure (井 style) */}
            <g>
              <rect x="10" y="32" width="80" height="6" rx="3" />
              <rect x="10" y="62" width="80" height="6" rx="3" />
              <rect x="64" y="5" width="6" height="90" rx="3" />
              <path d="M38,5 L38,65 Q38,95 15,95" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </g>

            {/* D - Pineapple Bun symbol */}
            <g transform="translate(18, 41)">
              <path d="M2,2 L10,2 A4,4 0 0 1 14,6 L14,14 A4,4 0 0 1 10,18 L2,18 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <line x1="4" y1="8" x2="12" y2="8" stroke="currentColor" strokeWidth="0.8" />
              <line x1="4" y1="12" x2="12" y2="12" stroke="currentColor" strokeWidth="0.8" />
              <line x1="7" y1="4" x2="7" y2="16" stroke="currentColor" strokeWidth="0.8" />
              <line x1="10" y1="4" x2="10" y2="16" stroke="currentColor" strokeWidth="0.8" />
            </g>

            {/* O - Rice Bowl symbol */}
            <g transform="translate(45, 41)">
              <circle cx="9" cy="9" r="9" fill="currentColor" />
              <path d="M5,11 Q5,15 9,15 Q13,15 13,11 Z" fill="white" />
              <path d="M5,11 L13,11 Q13,8 9,8 Q5,8 5,11 Z" fill="white" fillOpacity="0.8" />
            </g>

            {/* N - Bubble Tea symbol */}
            <g transform="translate(73, 40)">
               <path d="M2,1 L16,5 L14,18 L0,18 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
               <circle cx="4" cy="10" r="1" /><circle cx="7" cy="12" r="1" />
               <circle cx="10" cy="11" r="1" /><circle cx="5" cy="14" r="1" />
            </g>
          </svg>
        </div>
        
        {/* Right side links */}
        <div className="flex gap-10 text-[9px] font-bold tracking-[0.3em] text-neutral-800 uppercase">
          <button onClick={() => scrollTo(PageId.ContactUs)} className="hover:text-orange-500 transition-all duration-300">CONTACT US</button>
          <button onClick={() => scrollTo(PageId.StayTuned)} className="hover:text-orange-500 transition-all duration-300">STAY TUNED</button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
