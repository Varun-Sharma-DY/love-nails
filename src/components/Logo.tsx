import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} id="logo-container">
      <div className="relative flex items-center justify-center w-12 h-12" id="logo-icon-wrap">
        {/* Soft blush pink background bubble */}
        <div className="absolute inset-0 rounded-full bg-[#F6E6E8] opacity-80 blur-[2px]" id="logo-blush-bg" />
        
        {/* Elegant gold geometric/organic rings */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full text-[#D9C5A1]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          id="logo-gold-rings"
        >
          <circle cx="50" cy="50" r="38" strokeDasharray="4 2" />
          <circle cx="50" cy="50" r="32" />
        </svg>

        {/* Initials LN in Serif Font */}
        <span 
          className="relative font-serif text-lg tracking-wider text-[#333333] font-semibold mt-[2px]"
          id="logo-initials"
        >
          LN
        </span>
      </div>

      {showText && (
        <div className="flex flex-col" id="logo-text-wrap">
          <span className="font-serif text-lg tracking-widest text-[#333333] font-medium leading-none">
            LOVE NAILS
          </span>
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-gray-500 mt-1 leading-none font-light">
            Norwich
          </span>
        </div>
      )}
    </div>
  );
}
