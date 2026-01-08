
import React from 'react';

interface ChefSpriteProps {
  isPopOut?: boolean;
  isIdle?: boolean;
  withSign?: boolean;
  isCooking?: boolean;
  signText?: string;
  className?: string;
}

const ChefSprite: React.FC<ChefSpriteProps> = ({ 
  isPopOut = false, 
  isIdle = false, 
  withSign = false,
  isCooking = false,
  signText = "",
  className = "" 
}) => {
  return (
    <div className={`relative flex flex-col items-center justify-center transition-all duration-[1200ms] cubic-bezier(0.34, 1.56, 0.64, 1) transform ${isPopOut ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-40'} ${className}`}>
      <div className={`relative w-64 h-80 bg-transparent ${isIdle ? 'animate-chef-sway' : ''}`}>
        
        {/* Table / Cooking Station */}
        {isCooking && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-80 h-12 bg-[#8b4513] border-[6px] border-black z-10">
            <div className="absolute -top-10 left-4 w-16 h-10 bg-neutral-400 border-[4px] border-black">
              {/* Pot */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-neutral-300 border-[2px] border-black"></div>
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-neutral-200/50 animate-pulse"></div>
            </div>
            {/* Cutting board & veg */}
            <div className="absolute -top-4 right-6 w-20 h-4 bg-[#deb887] border-[4px] border-black">
              <div className="absolute -top-6 left-2 w-4 h-6 bg-orange-500 border-[2px] border-black"></div>
              <div className="absolute -top-4 left-8 w-6 h-4 bg-green-500 border-[2px] border-black"></div>
            </div>
          </div>
        )}

        {/* Hat */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-20 bg-white border-[6px] border-black rounded-sm shadow-sm animate-hat-tilt z-10"></div>
        
        {/* Face */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-24 h-24 bg-[#ffcc99] border-[6px] border-black z-0">
          <div className="absolute top-8 left-5 w-3 h-3 bg-black"></div>
          <div className="absolute top-8 right-5 w-3 h-3 bg-black"></div>
          {/* Beard/Moustache */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#4a2e19] border-[3px] border-black rounded-full"></div>
        </div>
        
        {/* Body/Apron */}
        <div className="absolute top-36 left-1/2 -translate-x-1/2 w-44 h-44 bg-white border-[6px] border-black overflow-hidden z-0">
          <div className="absolute top-0 left-0 w-full h-1/3 bg-black/5"></div>
          <div className="flex flex-col gap-4 mt-12 items-center">
            <div className="w-3 h-3 bg-black rounded-full"></div>
            <div className="w-3 h-3 bg-black rounded-full"></div>
          </div>
          {/* Black Apron Overlay */}
          <div className="absolute bottom-0 left-0 w-full h-3/5 bg-[#1a1a1a]"></div>
        </div>
        
        {/* Arms */}
        <div className={`absolute top-40 -left-12 w-16 h-28 bg-[#ffcc99] border-[6px] border-black origin-top rotate-12 ${isCooking ? 'animate-chef-cook-l' : 'animate-arm-left'} z-[-1]`}></div>
        <div className={`absolute top-40 -right-12 w-16 h-28 bg-[#ffcc99] border-[6px] border-black origin-top -rotate-12 ${isCooking ? 'animate-chef-cook-r' : 'animate-arm-right'} z-[-1]`}></div>

        {/* The Sign (Held by chef) */}
        {withSign && !isCooking && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[340px] bg-white border-[6px] border-black p-6 shadow-2xl z-30 transform -rotate-1 transition-all duration-1000 delay-500 flex flex-col items-center justify-center">
            <p className="text-[#f16e3a] text-3xl font-black text-center leading-tight tracking-tight">
              {signText}
            </p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes chef-sway {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes hat-tilt {
          0%, 100% { transform: translateX(-50%) rotate(0deg); }
          50% { transform: translateX(-50%) rotate(4deg); }
        }
        @keyframes arm-left {
          0%, 100% { transform: rotate(12deg); }
          50% { transform: rotate(20deg); }
        }
        @keyframes arm-right {
          0%, 100% { transform: rotate(-12deg); }
          50% { transform: rotate(-20deg); }
        }
        @keyframes chef-cook-l {
          0%, 100% { transform: rotate(45deg) translateY(0); }
          50% { transform: rotate(55deg) translateY(5px); }
        }
        @keyframes chef-cook-r {
          0%, 100% { transform: rotate(-45deg) translateY(0); }
          50% { transform: rotate(-55deg) translateY(5px); }
        }
        .animate-chef-sway { animation: chef-sway 4s ease-in-out infinite; }
        .animate-hat-tilt { animation: hat-tilt 6s ease-in-out infinite; }
        .animate-arm-left { animation: arm-left 5s ease-in-out infinite; }
        .animate-arm-right { animation: arm-right 5s ease-in-out infinite; }
        .animate-chef-cook-l { animation: chef-cook-l 0.6s ease-in-out infinite; }
        .animate-chef-cook-r { animation: chef-cook-r 0.6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default ChefSprite;
