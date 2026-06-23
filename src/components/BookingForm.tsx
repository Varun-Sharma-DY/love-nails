import React, { useState } from "react";
import { MessageSquare, Calendar, ShieldCheck, Heart, AlertCircle, Sparkles } from "lucide-react";
import { SALON_INFO, SERVICES_DATA } from "../data";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    preferredDate: "",
    preferredTime: "",
    notes: ""
  });
  
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const treatmentsList = SERVICES_DATA.flatMap((cat) => 
    cat.items.map((item) => `${cat.name} - ${item.name} (${item.price})`)
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name || !formData.phone || !formData.treatment || !formData.preferredDate || !formData.preferredTime) {
      setErrorMessage("Please complete all required fields (*).");
      return;
    }

    const messageText = `Hello Love Nails,

I'd like to book an appointment.

Name:
${formData.name}

Phone:
${formData.phone}

Treatment:
${formData.treatment}

Preferred Date:
${formData.preferredDate}

Preferred Time:
${formData.preferredTime}

Additional Notes:
${formData.notes || "None"}

Please confirm availability.

Thank you.`;

    const whatsappLink = `https://wa.me/${SALON_INFO.whatsapp}?text=${encodeURIComponent(messageText)}`;
    
    setHasSubmitted(true);

    setTimeout(() => {
      window.open(whatsappLink, "_blank", "noopener,noreferrer");
      setHasSubmitted(false);
    }, 800);
  };

  return (
    <section id="book" className="py-16 bg-[#FCFAF8] relative overflow-hidden text-[#333333]">
      <div className="absolute -bottom-12 -right-12 w-96 h-96 bg-[#F6E6E8] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-12 left-12 w-80 h-80 bg-[#EFE7E2] rounded-full blur-3xl opacity-60 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10" id="booking-full-frame">
        
        {/* Header section */}
        <div className="text-center max-w-xl mx-auto mb-12" id="booking-header">
          <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-bold text-[#D9C5A1] block mb-3">
            Instant WhatsApp Confirmation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#222222] font-bold leading-tight">
            Book An Appointment
          </h2>
          <div className="mt-4 h-[1.5px] w-16 bg-[#E8C7CC] mx-auto" />
          <p className="font-sans text-sm text-gray-750 font-semibold mt-4">
            Simply fill in your preferred schedule, and click request. You will be redirected to WhatsApp instantly to confirm with Love Nails. No account creation or pre-payment required.
          </p>
        </div>

        {/* Core Card with Glass border styling */}
        <div className="bg-white border-2 border-[#EFE7E2] shadow-xl rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12" id="booking-card-body">
          
          {/* Left Column Description / Highlight info */}
          <div className="md:col-span-4 bg-[#EFE7E2]/25 p-8 sm:p-10 border-b md:border-b-0 md:border-r-2 border-[#EFE7E2] flex flex-col justify-between" id="booking-card-left">
            <div className="space-y-6" id="booking-bullets">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-5 h-5 text-[#D9C5A1]" />
                <span className="font-serif text-base font-bold text-[#222222]">Our Booking Process</span>
              </div>
              
              <div className="space-y-4 text-left" id="step-cards">
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#E8C7CC] text-white flex items-center justify-center font-sans text-[11px] font-bold shrink-0 mt-0.5">1</span>
                  <div className="text-xs font-sans text-gray-700 font-semibold leading-relaxed">
                    <span className="font-bold text-[#222222] block">Submit Details</span>
                    Fill out treatment, time and date preferences in the form.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#E8C7CC] text-white flex items-center justify-center font-sans text-[11px] font-bold shrink-0 mt-0.5">2</span>
                  <div className="text-xs font-sans text-gray-700 font-semibold leading-relaxed">
                    <span className="font-bold text-[#222222] block">Open WhatsApp</span>
                    Click submit to instantly open your raw enquiry message on your phone or web browser.
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#E8C7CC] text-white flex items-center justify-center font-sans text-[11px] font-bold shrink-0 mt-0.5">3</span>
                  <div className="text-xs font-sans text-gray-700 font-semibold leading-relaxed">
                    <span className="font-bold text-[#222222] block">Confirm Slot</span>
                    Our team reviews your slots and sends custom replies and alternatives.
                  </div>
                </div>
              </div>
            </div>

            {/* Micro badges at bottom of left menu */}
            <div className="pt-8 border-t border-[#EFE7E2] space-y-3" id="booking-left-badges">
              <div className="flex items-center gap-2.5 text-xs font-sans text-gray-800 font-bold">
                <ShieldCheck className="w-4 h-4 text-[#D9C5A1]" />
                <span>Secure Data Exchange</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-sans text-gray-800 font-bold">
                <Heart className="w-4 h-4 text-[#E8C7CC]" />
                <span>Award-winning therapist</span>
              </div>
            </div>
          </div>

          {/* Form container on right */}
          <form 
            onSubmit={handleFormSubmit} 
            className="md:col-span-8 p-8 sm:p-10 space-y-6 text-left select-none" 
            id="booking-form-element"
          >
            
            {/* Error messaging bar */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-sans flex items-center gap-2" id="booking-form-error">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Grid inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="booking-grid-inputs">
              
              {/* Name (Required) */}
              <div className="flex flex-col" id="div-input-name">
                <label htmlFor="name" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Eleanor Vance"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors font-bold text-gray-900"
                />
              </div>

              {/* Phone (Required) */}
              <div className="flex flex-col" id="div-input-phone">
                <label htmlFor="phone" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  UK Mobile Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="e.g. 07940 451627"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors font-bold text-gray-900"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col sm:col-span-2" id="div-input-email">
                <label htmlFor="email" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="e.g. eleanor@vance.co.uk"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors font-bold text-gray-900"
                />
              </div>

              {/* Treatment select list */}
              <div className="flex flex-col sm:col-span-2" id="div-input-treatment">
                <label htmlFor="treatment" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Select Treatments *
                </label>
                <select
                  id="treatment"
                  name="treatment"
                  required
                  value={formData.treatment}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none bg-white transition-colors font-bold text-gray-900"
                >
                  <option value="">-- Choose a Luxury Treatment --</option>
                  {treatmentsList.map((t, idx) => (
                    <option key={idx} value={t}>
                      {t}
                    </option>
                  ))}
                  <option value="Custom Bespoke Beauty Request">Custom Bespoke Beauty Request</option>
                </select>
              </div>

              {/* Date */}
              <div className="flex flex-col" id="div-input-date">
                <label htmlFor="preferredDate" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  id="preferredDate"
                  name="preferredDate"
                  required
                  value={formData.preferredDate}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors font-bold text-gray-900"
                />
              </div>

              {/* Time */}
              <div className="flex flex-col" id="div-input-time">
                <label htmlFor="preferredTime" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Preferred Time *
                </label>
                <input
                  type="time"
                  id="preferredTime"
                  name="preferredTime"
                  required
                  value={formData.preferredTime}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors font-bold text-gray-900"
                />
              </div>

              {/* Notes */}
              <div className="flex flex-col sm:col-span-2" id="div-input-notes">
                <label htmlFor="notes" className="font-sans text-[10px] uppercase tracking-wider text-gray-950 font-bold mb-2">
                  Additional Notes (Designs, Removals needed?)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="e.g. I have existing gel on that needs removing, and would like a simple fine art design on 2 accent nails please."
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="font-sans text-sm px-4.5 py-3 rounded-lg border-2 border-gray-200 focus:border-[#E8C7CC] focus:ring-0 outline-none transition-colors resize-none font-bold text-gray-900"
                />
              </div>

            </div>

            {/* Submit button details */}
            <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4" id="booking-submit-row">
              <div className="flex items-center gap-2 text-xs text-gray-800 font-bold font-sans text-center sm:text-left select-none">
                <Calendar className="w-4 h-4 text-[#D9C5A1] shrink-0" />
                <span>Our team will verify details and suggest solutions promptly on mobile.</span>
              </div>
              
              <button
                type="submit"
                disabled={hasSubmitted}
                className="w-full sm:w-auto font-sans text-xs uppercase tracking-widest font-extrabold px-8 py-4.5 bg-[#E8C7CC] hover:bg-[#d4b3b8] text-white rounded-full shadow-md hover:shadow-lg disabled:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
                id="booking-submit-btn"
              >
                {hasSubmitted ? "Redirecting..." : "Request Appointment on WhatsApp"}
                <MessageSquare className="w-4 h-4 shrink-0" />
              </button>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
}
