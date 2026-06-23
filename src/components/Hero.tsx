import React from "react";
import { Star, Instagram, Facebook, MessageCircle, Award } from "lucide-react";
import HeroCarousel from "./HeroCarousel";
import { SALON_INFO } from "../data";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[auto] pt-24 pb-12 lg:pt-28 lg:pb-16 bg-[#FCFAF8] flex items-center overflow-hidden"
    >
      {/* Decorative ambient gradients */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none" id="hero-bg-shapes">
        <div className="absolute top-1/4 -left-12 w-64 h-64 rounded-full bg-[#F6E6E8] blur-3xl" />
        <div className="absolute bottom-1/4 -right-12 w-96 h-96 rounded-full bg-[#EFE7E2] blur-3xl opacity-75" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" id="hero-layout-grid-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Detail (45% on desktop -> lg:col-span-5) */}
          <div
            className="lg:col-span-5 flex flex-col justify-center order-1"
            id="hero-text-container"
          >
            <div className="flex flex-col gap-6">
              
              {/* Headline (Order 1 on mobile, Order 3 on desktop) */}
              <h1 className="font-serif tracking-tight text-[#333333] font-bold order-1 lg:order-3 text-[32px] sm:text-[40px] lg:text-[48px] xl:text-[56px] leading-[1.1]">
                Luxury Nails <br />
                <span className="font-serif italic text-[#D9C5A1] font-bold">& Custom Nail Art</span> <br />
                in Norwich.
              </h1>

              {/* Subheadline (Order 2 on mobile, Order 4 on desktop) */}
              <p className="font-sans text-sm sm:text-base text-gray-700 font-semibold leading-relaxed order-2 lg:order-4 max-w-xl">
                Expert BIAB gel, luxury acrylic extensions, builder gels, custom hand-painted nail designs, chrome finishes, and pampering manicures in a safe, fully inclusive boutique space.
              </p>

              {/* UK Hair & Beauty Awards Badge/Recognition Card (Order 3 on mobile, Order 2 on desktop) */}
              <div className="order-3 lg:order-2">
                <div className="flex items-center gap-4 p-4 bg-white border border-[#EFE7E2] rounded-2xl shadow-sm max-w-md">
                  <div className="shrink-0 w-12 h-14 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img 
                      src="/portfolio/uk awards.png" 
                      alt="UK Awards Finalist Logo" 
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        // Fallback placeholder with standard medal
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-sans text-[10px] uppercase tracking-widest text-[#D9C5A1] font-bold mb-0.5">National Recognition</p>
                    <p className="font-sans text-sm font-bold text-gray-800 leading-tight">UK Hair & Beauty Awards 2022 Finalist</p>
                    <p className="font-sans text-[11px] text-gray-500 font-medium mt-0.5">Elite service excellence in Norwich</p>
                  </div>
                </div>
              </div>

              {/* CTA Group (Order 4 on mobile, Order 6 on desktop) */}
              <div className="flex flex-col sm:flex-row gap-4 order-4 lg:order-6" id="hero-ctas">
                <button
                  onClick={() => handleScrollTo("#book")}
                  className="font-sans text-xs uppercase tracking-widest font-bold px-8 py-4 bg-[#E8C7CC] text-white rounded-full shadow-md hover:bg-[#d4b3b8] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center"
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => handleScrollTo("#services")}
                  className="font-sans text-xs uppercase tracking-widest font-bold px-8 py-4 bg-white text-gray-800 rounded-full border-2 border-[#EFE7E2] hover:bg-[#FCFAF8] shadow-sm transition-all duration-300 cursor-pointer text-center"
                >
                  View Services
                </button>
              </div>

              {/* Reviews / Statistics (Order 5 on mobile, Order 5 on desktop) */}
              <div className="flex items-center space-x-6 border-t border-[#EFE7E2] pt-5 order-5 lg:order-5" id="hero-social-reviews-bar">
                <div className="flex flex-col text-left" id="hero-stars-card">
                  <div className="flex items-center space-x-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D9C5A1] text-[#D9C5A1]" />
                    ))}
                    <span className="font-sans font-bold text-[#333333] text-sm ml-2">4.7 Stars</span>
                  </div>
                  <span className="font-sans text-[11px] uppercase tracking-wider text-gray-500 font-semibold">
                    63+ Google Reviews
                  </span>
                </div>

                {/* Vertical Separator */}
                <div className="h-10 w-px bg-gray-200" />

                {/* Floating luxury social icons */}
                <div className="flex items-center space-x-3" id="hero-crystal-socials">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#EFE7E2] hover:border-[#E8C7CC] text-gray-600 hover:text-[#E8C7CC] shadow-sm transition-all duration-300 hover:scale-105"
                    aria-label="Instagram Profile Link"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={SALON_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#EFE7E2] hover:border-[#E8C7CC] text-gray-600 hover:text-[#E8C7CC] shadow-sm transition-all duration-300 hover:scale-105"
                    aria-label="Facebook Page Link"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/${SALON_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[#EFE7E2] hover:border-[#E8C7CC] text-gray-600 hover:text-[#E8C7CC] shadow-sm transition-all duration-300 hover:scale-105"
                    aria-label="WhatsApp Chat Link"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Showcase (55% on desktop -> lg:col-span-7) */}
          <div
            className="lg:col-span-7 order-2"
            id="portfolio"
          >
            <div className="relative" id="carousel-outer-frame">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#E8C7CC]/20 rounded-full blur-xl z-0" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#D9C5A1]/20 rounded-full blur-xl z-0" />
              <div className="relative z-10" id="carousel-inner-wrap">
                <HeroCarousel />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
