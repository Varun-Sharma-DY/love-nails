import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Instagram } from "lucide-react";
import Logo from "./Logo";
import { SALON_INFO } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" }
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="luxury-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#F6E6E8] shadow-sm py-3"
            : "bg-[#FCFAF8]/60 backdrop-blur-md py-5 border-b border-gray-100/35"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleScrollTo("#home"); }} className="focus:outline-none">
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleScrollTo(item.href); }}
                className="font-sans text-xs uppercase tracking-widest text-[#333333]/80 hover:text-[#D9C5A1] transition-all duration-300 relative py-1 focus:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Call for Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#D9C5A1] transition-colors p-2"
              id="header-insta-link"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#book"
              onClick={(e) => { e.preventDefault(); handleScrollTo("#book"); }}
              className="font-sans text-xs uppercase tracking-widest font-semibold px-6 py-3 bg-[#E8C7CC] text-white hover:bg-[#D9C5A1] transition-all duration-300 rounded shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              id="header-cta-button"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Right Icons */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href="#book"
              onClick={(e) => { e.preventDefault(); handleScrollTo("#book"); }}
              className="font-sans text-[10px] uppercase tracking-widest font-semibold px-4 py-2.5 bg-[#E8C7CC] text-white rounded shadow-sm focus:outline-none"
              id="mobile-header-cta"
            >
              Book Now
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#333333] hover:text-[#D9C5A1] transition-colors focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              id="mobile-drawer-side"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-4/5 max-w-sm bg-[#FCFAF8] shadow-2xl p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col flex-1" id="mobile-drawer-top">
                <div className="flex items-center justify-between pb-6 border-b border-[#F6E6E8]">
                  <Logo showText={true} />
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 text-[#333333] hover:text-[#D9C5A1] transition-all"
                    id="mobile-drawer-close"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-col py-8 space-y-6" id="mobile-drawer-links">
                  {menuItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); handleScrollTo(item.href); }}
                      className="font-serif text-lg tracking-wider text-[#333333] hover:text-[#D9C5A1] transition-colors pl-2 border-l-2 border-transparent hover:border-[#E8C7CC]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom detail in Mobile Menu */}
              <div className="border-t border-[#F6E6E8] pt-6 flex flex-col space-y-4" id="mobile-drawer-bottom">
                <div className="flex items-center space-x-3 text-xs text-gray-500 font-sans">
                  <Phone className="w-4 h-4 text-[#D9C5A1]" />
                  <span>{SALON_INFO.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-gray-500 font-sans">
                  <Instagram className="w-4 h-4 text-[#D9C5A1]" />
                  <a href={SALON_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    @glamifiedbeautyandmassage
                  </a>
                </div>
                <a
                  href="#book"
                  onClick={(e) => { e.preventDefault(); handleScrollTo("#book"); }}
                  className="w-full text-center py-3 bg-[#E8C7CC] text-white font-sans text-xs uppercase tracking-widest font-semibold rounded shadow-sm hover:bg-[#D9C5A1] transition-all"
                  id="mobile-drawer-button"
                >
                  Book Appointment
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
