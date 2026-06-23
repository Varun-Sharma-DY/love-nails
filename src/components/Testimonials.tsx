import React, { useState, useEffect, useRef } from "react";
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS_DATA } from "../data";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slideTimerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    stopTimer();
    slideTimerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);
  };

  const stopTimer = () => {
    if (slideTimerRef.current) {
      clearInterval(slideTimerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const handleNextReview = () => {
    stopTimer();
    setActiveSlide((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    startTimer();
  };

  const handlePrevReview = () => {
    stopTimer();
    setActiveSlide((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
    startTimer();
  };

  return (
    <section id="testimonials" className="py-16 bg-[#FCFAF8] relative overflow-hidden text-[#333333]">
      <div className="absolute top-12 left-1/2 w-96 h-96 rounded-full bg-[#EFE7E2]/30 blur-3xl -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="testimonials-main-wrap">
        
        {/* Grid layout containing review stats on left, active reviews slider on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="testimonials-bento-grid">
          
          {/* Left Column: Overall stats */}
          <div className="lg:col-span-4 flex flex-col items-start" id="testimonials-stats-panel">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-bold text-[#D9C5A1] block mb-3">
              Verified Trust
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#222222] font-bold leading-tight">
              What Our Clients Say
            </h2>
            <div className="mt-4 h-[1.5px] w-16 bg-[#E8C7CC] mb-8" />

            {/* Main Scorecard container */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#EFE7E2] shadow-sm w-full select-none" id="review-scorecard">
              <span className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold">
                Overall Directory Rating
              </span>
              
              <div className="flex items-baseline gap-2 mt-2 mb-3">
                <span className="font-serif text-5xl font-bold text-[#222222]">4.9</span>
                <span className="font-sans text-sm text-gray-800 font-bold">out of 5 stars</span>
              </div>

              {/* 5 gold stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D9C5A1] text-[#D9C5A1]" />
                ))}
              </div>

              {/* Rating split visual bars */}
              <div className="space-y-2.5" id="stats-bars">
                <div className="flex items-center gap-3 text-xs font-sans text-gray-850 font-bold">
                  <span className="w-8 shrink-0">5 star</span>
                  <div className="flex-1 h-3 bg-[#FCFAF8] rounded-full overflow-hidden border border-gray-200">
                    <div className="h-full bg-[#E8C7CC] rounded-full w-[96%]" />
                  </div>
                  <span className="w-6 text-right shrink-0">96%</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-sans text-gray-850 font-bold">
                  <span className="w-8 shrink-0">4 star</span>
                  <div className="flex-1 h-3 bg-[#FCFAF8] rounded-full overflow-hidden border border-gray-200">
                    <div className="h-full bg-[#E8C7CC]/60 rounded-full w-[4%]" />
                  </div>
                  <span className="w-6 text-right shrink-0">4%</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-sans text-gray-400 font-bold">
                  <span className="w-8 shrink-0">3 star</span>
                  <div className="flex-1 h-3 bg-[#FCFAF8] rounded-full overflow-hidden border border-gray-200">
                    <div className="h-full bg-transparent w-0" />
                  </div>
                  <span className="w-6 text-right shrink-0">0%</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between text-xs font-sans" id="reviews-count-badge">
                <span className="text-[#222222] font-bold uppercase tracking-wider">Verified bookings</span>
                <span className="text-[#D9C5A1] font-extrabold uppercase tracking-wider">76+ reviews</span>
              </div>
            </div>
          </div>

          {/* Right Column: Sliding reviews */}
          <div className="lg:col-span-8 flex flex-col justify-center h-full relative" id="testimonials-slider-panel">
            
            <div className="relative bg-white border-2 border-[#EFE7E2] p-8 sm:p-12 rounded-3xl shadow-sm min-h-[300px] flex flex-col justify-between overflow-hidden" id="testimonials-slider-box">
              
              {/* Back quote logo decoration */}
              <div className="absolute top-6 right-6 text-[#F6E6E8]/40 select-none z-0">
                <MessageSquareQuote className="w-24 h-24 stroke-[1]" />
              </div>

              <div className="relative z-10" id="slider-content">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col select-none text-left"
                    id={`active-slide-${activeSlide}`}
                  >
                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(TESTIMONIALS_DATA[activeSlide].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D9C5A1] text-[#D9C5A1]" />
                      ))}
                    </div>

                    {/* Review text with deep high contrast text */}
                    <p className="font-serif italic text-lg sm:text-xl text-[#222222] font-bold leading-relaxed max-w-2xl mb-8">
                      "{TESTIMONIALS_DATA[activeSlide].review}"
                    </p>

                    {/* Reviewer details */}
                    <div className="flex items-center gap-4.5" id="reviewer-badge">
                      <div className="w-12 h-12 rounded-full bg-[#F6E6E8] border border-[#E8C7CC] flex items-center justify-center font-serif text-lg font-bold text-[#222222] shrink-0">
                        {TESTIMONIALS_DATA[activeSlide].avatar || TESTIMONIALS_DATA[activeSlide].name.charAt(0)}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-serif text-base font-bold text-[#222222]">
                          {TESTIMONIALS_DATA[activeSlide].name}
                        </span>
                        <span className="font-sans text-[10px] uppercase tracking-widest text-[#D9C5A1] font-bold mt-0.5 animate-pulse">
                          Verified Client • {TESTIMONIALS_DATA[activeSlide].date || "June 2026"}
                        </span>
                      </div>
                    </div>

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Nav Buttons at bottom right */}
              <div className="mt-8 flex justify-end space-x-3 relative z-10" id="slider-arrows">
                <button
                  onClick={handlePrevReview}
                  className="p-2.5 rounded-full border-2 border-[#EFE7E2] text-gray-700 hover:text-white hover:bg-[#E8C7CC] hover:border-[#E8C7CC] bg-white transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  onClick={handleNextReview}
                  className="p-2.5 rounded-full border-2 border-[#EFE7E2] text-gray-700 hover:text-white hover:bg-[#E8C7CC] hover:border-[#E8C7CC] bg-white transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

            </div>

            {/* Slider bullet dashes */}
            <div className="flex justify-center space-x-2.5 mt-6" id="slider-bullets">
              {TESTIMONIALS_DATA.map((_, index) => (
                <button
                  key={index}
                  onClick={() => { stopTimer(); setActiveSlide(index); startTimer(); }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    index === activeSlide ? "w-10 bg-[#E8C7CC]" : "w-2.5 bg-gray-250 hover:bg-[#E8C7CC]/50"
                  }`}
                  aria-label={`Go to testimonial slider ${index + 1}`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
