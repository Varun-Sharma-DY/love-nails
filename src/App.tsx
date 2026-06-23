import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import ServicesList from "./components/ServicesList";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFAF8] text-[#333333] selection:bg-[#E8C7CC] selection:text-white" id="lovenails-app-root">
      {/* Sticky navigation bar */}
      <Header />

      <main id="lovenails-main-content">
        {/* Two-column Hero Layout & Portfolio Showcase inside Carousel */}
        <Hero />

        {/* About Love Nails & Inclusivity */}
        <About />

        {/* Bento Feature values of the salon */}
        <WhyChooseUs />

        {/* Menu pricing for Nails, Packages */}
        <ServicesList />

        {/* Detailed Google Maps NR2 location coords & hours */}
        <Contact />

        {/* Client rating sliders reviews */}
        <Testimonials />

        {/* Form submitting direct template to WhatsApp */}
        <BookingForm />
      </main>

      {/* Styled quick links luxury footer */}
      <Footer />
    </div>
  );
}
