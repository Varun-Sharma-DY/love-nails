import React from "react";
import { MapPin, Phone, Instagram, Facebook, Clock, Navigation, CheckCircle } from "lucide-react";
import { SALON_INFO, OPENING_HOURS } from "../data";

export default function Contact() {
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SALON_INFO.address)}`;

  return (
    <section id="contact" className="py-16 bg-[#EFE7E2]/15 relative overflow-hidden text-[#333333]">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#E8C7CC]/15 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="contact-main-wrap">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12" id="contact-heading-box">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-bold text-[#D9C5A1] block mb-3">
            Boutique Locations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#222222] font-bold leading-tight">
            Contact & Location
          </h2>
          <div className="mt-4 h-[1.5px] w-16 bg-[#E8C7CC] mx-auto" />
          <p className="font-sans text-sm text-gray-755 font-semibold mt-3">
            Find our luxurious boutique salon in the vibrant, historic heart of Norwich at St Gregorys Alley.
          </p>
        </div>

        {/* Responsive Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="contact-layout-grid">
          
          {/* Card left: Clinic Contact & Opening Hours */}
          <div className="lg:col-span-7 space-y-6" id="contact-left-half">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="contact-card-split">
              
              {/* Card info */}
              <div className="p-8 bg-white border-2 border-[#EFE7E2] rounded-2xl shadow-sm space-y-6" id="salon-details-card">
                <span className="font-sans text-[11px] uppercase tracking-widest text-[#D9C5A1] font-bold block">
                  Studio Info
                </span>
 
                <div className="space-y-4" id="salon-info-lines">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-[#F6E6E8] text-[#E8C7CC] rounded-lg shadow-sm shrink-0">
                      <MapPin className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <div className="text-left">
                      <span className="font-serif text-sm font-bold text-[#222222] block">Our Address</span>
                      <span className="font-sans text-xs text-gray-800 font-bold leading-relaxed mt-1 block">
                        {SALON_INFO.address}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-[#F6E6E8] text-[#E8C7CC] rounded-lg shadow-sm shrink-0">
                      <Phone className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <div className="text-left">
                      <span className="font-serif text-sm font-bold text-[#222222] block">Phone Enquiries</span>
                      <a href={`tel:${SALON_INFO.phone}`} className="font-sans text-xs text-gray-850 font-bold hover:underline mt-1 block hover:text-[#E8C7CC]">
                        {SALON_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social media connections */}
                <div className="pt-6 border-t border-gray-205 flex items-center gap-4" id="salon-socials-horizontal">
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 border-gray-100 text-gray-700 hover:text-white hover:bg-[#E8C7CC] hover:border-[#E8C7CC] text-xs font-sans font-bold transition-all cursor-pointer"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={SALON_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 border-gray-100 text-gray-700 hover:text-white hover:bg-[#E8C7CC] hover:border-[#E8C7CC] text-xs font-sans font-bold transition-all cursor-pointer"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                </div>

              </div>

              {/* Card hours */}
              <div className="p-8 bg-white border-2 border-[#EFE7E2] rounded-2xl shadow-sm text-left" id="opening-hours-card">
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-4.5 h-4.5 text-[#D9C5A1]" />
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#D9C5A1] font-bold block mt-0.5">
                    Opening Hours
                  </span>
                </div>

                <div className="space-y-3" id="hours-list-deck">
                  {OPENING_HOURS.map((oh) => (
                    <div key={oh.day} className="flex justify-between items-center text-xs font-sans pb-2 border-b border-gray-100" id={`hours-row-${oh.day}`}>
                      <span className="text-[#222222] font-bold">{oh.day}</span>
                      <span className={`font-extrabold ${oh.hours === "Closed" ? "text-gray-400" : "text-[#D9C5A1]"}`}>
                        {oh.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Note alert regarding Parking and Location */}
            <div className="p-6 rounded-2xl bg-white border-2 border-[#EFE7E2] shadow-sm flex items-start gap-4" id="address-tips-alert">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[#FCFAF8] border-2 border-[#EFE7E2] flex items-center justify-center text-[#D9C5A1]">
                <Navigation className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="text-left select-none">
                <span className="font-serif text-sm font-bold text-[#222222] block">Parking & Accessibility Tip</span>
                <span className="font-sans text-xs text-gray-800 font-semibold mt-1.5 leading-relaxed block">
                  St Gregorys Alley is situated in the heart of Norwich, easily accessible on foot or transport, surrounded by popular landmarks and near ample public parking spaces. Our salon is quiet, fully secure, warm, and highly comfortable.
                </span>
              </div>
            </div>

          </div>

          {/* Card right: Google Map Embed Placeholder */}
          <div className="lg:col-span-5 h-full" id="contact-right-half">
            
            <div className="p-4 bg-white border-2 border-[#EFE7E2] rounded-3xl shadow-sm flex flex-col h-full justify-between" id="map-wrap">
              
              <div className="relative rounded-2xl overflow-hidden bg-[#FCFAF8] border border-gray-200 h-[320px] lg:h-[350px] shadow-inner flex flex-col items-center justify-center p-6 text-center select-none animate-pulse-slow" id="simulated-map-frame">
                
                {/* SVG vector decorative blueprint representing Norwich NR3 region mapping */}
                <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full text-gray-250 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M 0 50 Q 150 70 400 40" strokeWidth="2.5" />
                  <path d="M 0 160 Q 200 120 400 180" strokeWidth="3" />
                  <path d="M 80 0 L 100 300" strokeWidth="1" strokeDasharray="3 3" />
                  <path d="M 280 0 Q 220 150 300 300" strokeWidth="2" />
                  
                  {/* Highlight circles */}
                  <circle cx="180" cy="115" r="50" fill="#E8C7CC" fillOpacity="0.1" />
                  <circle cx="180" cy="115" r="24" fill="#D9C5A1" fillOpacity="0.15" />
                  
                  {/* Roads labels */}
                  <text x="10" y="40" fill="#6B7280" fontSize="9" fontFamily="sans-serif" fontWeight="bold">St Gregorys Alley</text>
                  <text x="210" y="220" fill="#6B7280" fontSize="9" fontFamily="sans-serif" fontWeight="bold">Norwich Lanes</text>
                </svg>

                <div className="relative z-10 flex flex-col items-center" id="map-prompt">
                  {/* Glowing Pin */}
                  <div className="relative flex items-center justify-center w-14 h-14 mb-4" id="glowing-pin">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8C7CC] opacity-60" />
                    <div className="relative w-10 h-10 rounded-full bg-[#E8C7CC] border border-white text-white flex items-center justify-center shadow">
                      <MapPin className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </div>

                  <h3 className="font-serif text-lg text-[#222222] font-bold tracking-wide">
                    {SALON_INFO.name}
                  </h3>
                  <p className="font-sans text-xs text-gray-800 font-bold max-w-xs mt-1.5 leading-relaxed">
                    2 St Gregorys Alley, Norwich NR2 1ER
                  </p>
                  
                  <a
                    href={mapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 font-sans text-[10px] uppercase tracking-widest font-extrabold px-6 py-3.5 bg-[#E8C7CC] text-white hover:bg-[#d4b3b8] rounded shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                    id="map-link-btn"
                  >
                    Open in Google Maps
                    <Navigation className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
              
              <div className="pt-4 flex items-center justify-center gap-2 text-xs font-sans text-gray-885 font-bold animate-pulse" id="map-cert">
                <CheckCircle className="w-4 h-4 text-[#D9C5A1]" />
                <span>Verified Salon Site • Norwich NR2</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
