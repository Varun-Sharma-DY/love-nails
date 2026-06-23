import React, { useState } from "react";
import { Sparkles, Clock, Percent, ThumbsUp, ArrowRight } from "lucide-react";
import { SERVICES_DATA, PACKAGES_DATA } from "../data";
import { motion, AnimatePresence } from "framer-motion";

export default function ServicesList() {
  const [activeCategory, setActiveCategory] = useState(SERVICES_DATA[0].id);

  const handleScrollToBooking = () => {
    const element = document.querySelector("#book");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const selectedCategoryData = SERVICES_DATA.find((cat) => cat.id === activeCategory);

  return (
    <section id="services" className="py-16 bg-[#FCFAF8] relative overflow-hidden text-[#333333]">
      <div className="absolute top-12 left-1/4 w-96 h-96 rounded-full bg-[#E8C7CC]/10 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="services-parent-wrap">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12" id="services-header-box">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-bold text-[#D9C5A1] block mb-3 animate-pulse">
            Pure Indulgence Menu
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#222222] font-bold leading-tight">
            Services & Pricing
          </h2>
          <div className="mt-4 h-[1.5px] w-16 bg-[#E8C7CC] mx-auto" id="pricing-decorator-line" />
          <p className="font-sans text-sm text-gray-750 font-semibold mt-4">
            Meticulously customized Treatments in Nails, Brows, Lashes & Massage. Choose a category below to explore the exquisite treatment combinations.
          </p>
        </div>

        {/* Categories Tab Selector (Luxury styling, responsive scrolls) */}
        <div className="flex justify-start md:justify-center overflow-x-auto pb-4 mb-10 scrollbar-none border-b border-[#F6E6E8]" id="services-tab-scroll">
          <div className="flex space-x-2 px-1" id="services-inner-tabs">
            {SERVICES_DATA.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`font-sans text-xs uppercase tracking-widest whitespace-nowrap px-6 py-3.5 rounded-full border transition-all duration-300 focus:outline-none cursor-pointer font-bold ${
                  activeCategory === category.id
                    ? "bg-[#E8C7CC] text-white border-[#E8C7CC] shadow-md"
                    : "bg-white text-gray-800 border-[#EFE7E2] hover:border-[#D9C5A1] hover:text-[#D9C5A1]"
                }`}
                id={`tab-${category.id}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Category View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16" id="services-dynamic-grid">
          
          {/* Category Image Cover Card */}
          <div className="lg:col-span-5 h-full" id="services-grid-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-[#EFE7E2] h-[320px] md:h-[450px]"
                id="dynamic-cat-img-box"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 z-10" />
                <img
                  src={selectedCategoryData?.imageUrl}
                  alt={selectedCategoryData?.name}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = `https://images.unsplash.com/photo-1622398480934-a1f03211a133?q=80&w=800&auto=format&fit=crop`;
                  }}
                />
                
                {/* Visual Title Card Overlay */}
                <div className="absolute bottom-6 left-6 right-6 z-20 text-white" id="dynamic-cat-text">
                  <h3 className="font-serif text-2xl font-bold h-auto mb-1 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#D9C5A1]" />
                    {selectedCategoryData?.name}
                  </h3>
                  <p className="font-sans text-xs text-gray-200 mt-2 font-semibold leading-relaxed">
                    {selectedCategoryData?.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pricing Menu items list */}
          <div className="lg:col-span-7 flex flex-col justify-between self-stretch" id="services-prices-list-pane">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
                id="prices-inner-wrap"
              >
                {selectedCategoryData?.items.map((item) => (
                  <div 
                    key={item.id} 
                    className="group border-b border-gray-200 pb-5 flex flex-col justify-between transition-colors hover:bg-neutral-50 px-3 py-2 rounded-xl"
                    id={`treatment-${item.id}`}
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-serif text-lg text-[#222222] font-bold tracking-wide">
                        {item.name}
                      </h4>
                      <div className="h-[1px] flex-grow mx-4 border-b border-dotted border-gray-400" />
                      <span className="font-sans text-xl font-bold text-[#222222] group-hover:text-[#E8C7CC] transition-colors whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-gray-700 text-xs font-sans font-semibold" id={`treatment-details-${item.id}`}>
                      {item.duration && (
                        <div className="flex items-center gap-1.5 text-gray-900 font-bold">
                          <Clock className="w-4 h-4 text-[#D9C5A1]" />
                          <span>{item.duration}</span>
                        </div>
                      )}
                      {item.note && (
                        <span className="text-gray-700 font-bold bg-[#EFE7E2]/40 px-2 py-0.5 rounded border border-[#EFE7E2]/80">{item.note}</span>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Micro booking prompt under lists */}
            <div className="mt-8 bg-[#EFE7E2]/30 rounded-xl p-6 border-2 border-[#EFE7E2] flex flex-col sm:flex-row items-center justify-between gap-4" id="pricing-booking-tip">
              <div className="max-w-md select-none text-left" id="pricing-tip-left">
                <span className="font-serif italic text-base text-[#222222] font-bold block">
                  Looking for custom creations?
                </span>
                <span className="font-sans text-xs text-gray-800 font-semibold block mt-1 leading-relaxed">
                  Connect with our team for a custom treatment request or complex structural nail sets.
                </span>
              </div>
              <button
                onClick={handleScrollToBooking}
                className="font-sans text-[11px] uppercase tracking-widest font-bold px-5 py-3 bg-white text-[#333333] hover:text-[#E8C7CC] border-2 border-[#E8C7CC] rounded-full shadow-sm hover:shadow transition-all duration-300 flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                Enquire Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* BEAUTY PACKAGES SECTION */}
        <div id="pricing-packages-deck" className="pt-12 border-t border-[#F6E6E8] relative">
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#D9C5A1]/5 blur-3xl pointer-events-none" />
          
          <div className="text-center max-w-xl mx-auto mb-10" id="packages-header">
            <div className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F6E6E8] rounded-full text-xs font-sans text-gray-800 font-bold mb-3 border border-[#E8C7CC]">
              <Percent className="w-3.5 h-3.5 text-[#E8C7CC]" />
              <span>Bespoke Packages</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl tracking-tight text-[#222222] font-bold leading-tight">
              Exclusive Beauty Packages
            </h3>
            <p className="font-sans text-xs text-gray-800 font-semibold mt-2">
              Maximize your savings and results with our premium pre-booked beauty combinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="packages-grid">
            {PACKAGES_DATA.map((pack) => (
              <div
                key={pack.id}
                className="p-8 bg-white border border-[#EFE7E2] hover:border-[#E8C7CC] rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
                id={`package-card-${pack.id}`}
              >
                <div>
                  {/* Saving Accent Tag */}
                  <div className="absolute top-4 right-4 bg-[#F6E6E8] border border-[#E8C7CC] text-[#222222] px-3.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider">
                    Save {pack.saving}
                  </div>

                  <h4 className="font-serif text-lg font-bold tracking-wide text-[#222222] mb-2 pr-12">
                    {pack.name}
                  </h4>
                  
                  <div className="flex items-baseline mb-6">
                    <span className="font-sans text-3xl font-bold text-[#222222]">{pack.price}</span>
                    <span className="font-sans text-xs text-gray-500 font-bold ml-2">Package Offer</span>
                  </div>

                  {/* Included list with dark high-contrast style */}
                  <ul className="space-y-3 mb-8" id={`package-list-${pack.id}`}>
                    {pack.includes.map((inc, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs font-sans text-gray-800 font-semibold">
                        <ThumbsUp className="w-3.5 h-3.5 text-[#E8C7CC] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={handleScrollToBooking}
                  className="w-full text-center py-4 bg-[#FCFAF8] text-[#333333] hover:bg-[#E8C7CC] hover:text-white border-2 border-[#E8C7CC] font-sans text-xs uppercase tracking-widest font-bold rounded-full shadow-sm hover:shadow transition-all duration-300 cursor-pointer"
                >
                  Book Package
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
