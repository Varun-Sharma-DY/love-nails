import React from "react";
import { 
  Heart, 
  Smile, 
  Accessibility, 
  Armchair, 
  ParkingCircle, 
  CalendarRange, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  Sparkles,
  Users
} from "lucide-react";
import { SALON_INFO } from "../data";
import { motion } from "framer-motion";

export default function About() {
  const inclusivityItems = [
    { label: "Women-Owned Business", icon: Sparkles, desc: "Bespoke female-led salon dedicated to premium standards." },
    { label: "LGBTQ+ Friendly", icon: Heart, desc: "A cozy community welcoming absolutely everyone." },
    { label: "Transgender Safe Space", icon: ShieldCheck, desc: "Respectful, warm and fully supportive environment." },
    { label: "Wheelchair Accessible Entrance", icon: Accessibility, desc: "Easy, smooth step-free access for all." },
    { label: "Wheelchair Accessible Seating", icon: Armchair, desc: "Specially configured spaces for complete comfort." },
    { label: "Wheelchair Accessible Parking", icon: ParkingCircle, desc: "Reserved convenient parking directly nearby." },
    { label: "Gender Neutral Toilets", icon: Users, desc: "Private and inclusive facilities for guests." },
    { label: "Appointment Based Service", icon: CalendarRange, desc: "One-on-one attention with zero rushed delays." },
    { label: "Debit & Credit Cards Accepted", icon: CreditCard, desc: "Seamless billing with major chip & PIN cards." },
    { label: "NFC Mobile Payments Accepted", icon: Smartphone, desc: "Quick contactless Apple Pay and Google Pay." }
  ];

  return (
    <section id="about" className="py-20 bg-[#FCFAF8] relative overflow-hidden text-[#333333]">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#EFE7E2] opacity-50 blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#F6E6E8] opacity-40 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="about-container">
        
        {/* ABOUT LOVE NAILS DIVISION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24" id="about-love-nails-grid">
          
          {/* Aesthetic Nail Art Illustration Frame */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col"
            id="about-illustration-wrap"
          >
            <div className="relative bg-white rounded-xl p-3 shadow-md border border-gray-100 flex flex-col max-w-sm sm:max-w-md mx-auto lg:mx-0 select-none" id="about-illustration-box">
              <img
                src="/portfolio/p4.png"
                alt="Love Nails Creative Showcase"
                className="w-full h-auto object-contain rounded-lg shadow-sm transform hover:scale-[1.01] transition-transform duration-500"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop";
                }}
              />
              <div className="pt-3 pb-1 text-center" id="about-showcase-caption">
                <p className="font-serif italic text-xs sm:text-xs font-bold text-gray-700 uppercase tracking-widest leading-normal">
                  "Creative Precision • Love Nails Norwich"
                </p>
              </div>
            </div>
          </motion.div>

          {/* About Texts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
            id="about-text-box"
          >
            <div className="mb-4 text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#D9C5A1]">
              Highly Rated Norwich Nail Salon
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#333333] font-bold mb-8">
              About Love Nails
            </h2>

            <div className="space-y-6 font-sans text-sm sm:text-base text-gray-800 font-semibold leading-relaxed max-w-2xl" id="about-paragraphs">
              <p>
                Love Nails is a highly-rated nail salon in Norwich known for intricate nail designs, welcoming service, creative nail artistry, and long-lasting results.
              </p>
              <p>
                Clients regularly praise the salon's attention to detail, ability to recreate complex nail designs, friendly atmosphere, and commitment to customer satisfaction.
              </p>
              <p>
                The salon is a popular destination for clients seeking beautiful acrylic nails, gel nails, chrome finishes, nail art, and bespoke nail designs.
              </p>
            </div>
          </motion.div>

        </div>

        {/* INCLUSIVITY & ACCESSIBILITY FEATURE SECTION */}
        <div className="border-t border-[#E8C7CC]/20 pt-16" id="accessibility-section">
          <div className="text-center max-w-3xl mx-auto mb-16" id="inclusion-header">
            <span className="text-xs font-sans uppercase tracking-[0.2em] font-bold text-[#D9C5A1]">
              Safe & Inclusive Spaces
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 mt-2 mb-4">
              Accessibility & Inclusivity
            </h3>
            <p className="font-sans text-sm text-gray-700 font-semibold max-w-2xl mx-auto leading-relaxed">
              We believe luxury nail therapy should be premium, comfortable, and warm for everyone. Here are the core values, facilities, and amenities integrated into our salon environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6" id="inclusion-cards-deck">
            {inclusivityItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="p-5 rounded-2xl bg-white/70 backdrop-blur-md border border-[#F6E6E8] hover:border-[#D9C5A1]/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  id={`inclusion-card-${idx}`}
                >
                  <div>
                    <div className="p-2.5 rounded-xl bg-[#F6E6E8]/70 text-[#D9C5A1] w-fit mb-4">
                      <IconComp className="w-5 h-5 shrink-0" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-gray-900 leading-snug mb-1">
                      {item.label}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-gray-700 mt-2 font-medium leading-normal">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
