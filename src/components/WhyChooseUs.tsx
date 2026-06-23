import React from "react";
import * as Icons from "lucide-react";
import { REASONS_DATA } from "../data";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  // Resolve icons dynamically with fallbacks
  const getIcon = (name: string) => {
    switch (name) {
      case "Sparkles":
        return <Icons.Sparkles className="w-6 h-6 text-[#D9C5A1]" />;
      case "Award":
        return <Icons.Award className="w-6 h-6 text-[#D9C5A1]" />;
      case "Palette":
        return <Icons.Paintbrush className="w-6 h-6 text-[#D9C5A1]" />;
      case "FlameKindling":
        return <Icons.Sparkles className="w-6 h-6 text-[#D9C5A1]" />;
      case "Heart":
        return <Icons.Heart className="w-6 h-6 text-[#D9C5A1]" />;
      case "ShieldCheck":
        return <Icons.ShieldCheck className="w-6 h-6 text-[#D9C5A1]" />;
      case "Users":
        return <Icons.UserCheck className="w-6 h-6 text-[#D9C5A1]" />;
      case "CalendarRange":
        return <Icons.CalendarDays className="w-6 h-6 text-[#D9C5A1]" />;
      case "Smile":
        return <Icons.Sparkles className="w-6 h-6 text-[#D9C5A1]" />;
      case "ThumpsUp":
        return <Icons.Check className="w-6 h-6 text-[#D9C5A1]" />;
      default:
        return <Icons.CheckSquare className="w-6 h-6 text-[#D9C5A1]" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-16 bg-[#EFE7E2]/20 relative overflow-hidden text-[#333333]">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#F6E6E8] opacity-60 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="why-choose-wrap">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="why-header-wrapper">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-bold text-[#D9C5A1] block mb-3">
            Our Elite Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#333333] font-bold leading-tight">
            Why Choose Love Nails
          </h2>
          <div className="mt-4 h-[1px] w-16 bg-[#E8C7CC] mx-auto" />
          <p className="font-sans text-sm text-gray-700 font-semibold mt-4">
            Combining award-winning premium nail creativity with meticulous, clinical hygiene and luxury spa surroundings in Norwich.
          </p>
        </div>

        {/* 10 Gorgeous Feature Cards in Bento Grid */}
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          id="why-cards-deck"
        >
          {REASONS_DATA.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 bg-white border border-[#F6E6E8]/85 hover:border-[#E8C7CC] rounded-xl shadow-md transition-all self-stretch flex flex-col justify-between"
              id={`why-card-${reason.id}`}
            >
              <div className="flex flex-col flex-1" id={`why-card-top-${reason.id}`}>
                {/* Custom Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-[#FCFAF8] border border-[#F6E6E8] flex items-center justify-center mb-5 shadow-sm">
                  {getIcon(reason.iconName)}
                </div>
                
                <h3 className="font-serif text-base text-[#333333] font-bold tracking-wide mb-2.5">
                  {reason.title}
                </h3>
                <p className="font-sans text-[12px] text-gray-700 leading-relaxed font-semibold">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
