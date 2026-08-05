import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Clock, QrCode, Mail, Loader2, Send, CheckCircle } from "lucide-react";
import { StoreLocation } from "../types";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    patronName: "",
    email: "",
    inquiryType: "bespoke-tailoring",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const locations: StoreLocation[] = [
    {
      city: "MILAN ATELIER",
      address: "Via della Spiga, 12, Milano",
      phone: "+39 02 8872 1012",
      hours: ["Mon - Sat: 10:00 - 18:00", "Sunday: Closed"],
    },
    {
      city: "PARIS PRIVATE SALON",
      address: "Rue du Faubourg Saint-Honoré, 24, Paris",
      phone: "+33 1 4268 5024",
      hours: ["By Secret Appointment Only", "Closed to Public"],
    },
    {
      city: "LONDON STUDIO",
      address: "14 Savile Row, Mayfair, London",
      phone: "+44 20 7493 0014",
      hours: ["Mon - Fri: 09:30 - 19:00", "Sat: By Appointment"],
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patronName || !formData.email || !formData.message) {
      alert("Please enter all required fields to register your inquiry.");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API transmit with beautiful animation delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        patronName: "",
        email: "",
        inquiryType: "bespoke-tailoring",
        message: "",
      });
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-36 bg-[#050505] overflow-hidden"
    >
      {/* Decorative luxury lighting glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[60vw] h-[40vh] bg-[#D4AF37]/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="mb-20 md:mb-28 text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">
            — PATRON COMMUNICATIONS —
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide font-semibold">
            Atelier Registration
          </h2>
          <div className="h-[1px] w-24 bg-[#D4AF37]/30 mx-auto mt-6" />
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Store Information & QR Gateway (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div>
              <h3 className="text-lg tracking-[0.3em] uppercase text-[#D4AF37] font-serif font-semibold mb-6">
                SALON DIRECTORIES
              </h3>
              
              <div className="space-y-8">
                {locations.map((loc) => (
                  <div
                    key={loc.city}
                    className="flex flex-col gap-2 pb-6 border-b border-[rgba(212,175,55,0.08)] group"
                    id={`location-${loc.city.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <span className="text-xs tracking-[0.25em] text-white font-serif font-bold group-hover:text-[#D4AF37] transition-colors duration-300">
                      {loc.city}
                    </span>
                    <p className="flex items-center gap-2 text-xs font-light text-[#B8B8B8] font-sans">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]/60" />
                      {loc.address}
                    </p>
                    <p className="flex items-center gap-2 text-xs font-light text-[#B8B8B8] font-sans">
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]/60" />
                      {loc.phone}
                    </p>
                    <div className="flex items-start gap-2 text-[11px] font-light text-[#B8B8B8]/60 font-sans mt-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]/40 mt-0.5" />
                      <div>
                        {loc.hours.map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium QR Code Portal */}
            <div
              className="p-6 rounded-2xl bg-[#0D0D0D] border border-[rgba(212,175,55,0.18)] flex items-center gap-6"
              id="qr-portal-container"
            >
              <div className="w-16 h-16 rounded-xl border border-[#D4AF37]/30 bg-[#050505] flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.05)] relative overflow-hidden group-hover:border-[#D4AF37] transition-all duration-500">
                <QrCode className="w-10 h-10" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/0 via-[#D4AF37]/10 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              <div>
                <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] font-bold">
                  SECURED TELEMETRY PORTAL
                </span>
                <h4 className="text-xs tracking-[0.15em] text-white font-semibold mt-1 font-serif uppercase">
                  PATRON EXCLUSIVE DISCORD
                </h4>
                <p className="text-[10px] font-light text-[#B8B8B8] font-sans mt-0.5 leading-tight">
                  Scan to authenticate credentials and access the private couture channel.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Luxury Inquiry Form (7 columns) */}
          <div className="lg:col-span-7">
            <div className="relative p-8 md:p-10 rounded-2xl bg-[#0D0D0D]/60 backdrop-blur-md border border-[rgba(212,175,55,0.18)] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    id="atelier-inquiry-form"
                  >
                    <div>
                      <h3 className="text-xl font-serif text-white tracking-wide font-medium mb-1">
                        Inquiry Registration
                      </h3>
                      <p className="text-xs text-[#B8B8B8] font-light font-sans mb-6">
                        Establish private transmission with our Milan Master Atelier.
                      </p>
                    </div>

                    {/* Patron Name Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="patronName" className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                        Patron Name *
                      </label>
                      <input
                        type="text"
                        id="patronName"
                        name="patronName"
                        required
                        value={formData.patronName}
                        onChange={handleInputChange}
                        placeholder="e.g. Alistair Sterling"
                        className="w-full bg-[#050505] border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-0 rounded-lg px-4 py-3.5 text-sm text-white placeholder-white/20 font-sans transition-colors duration-300"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                        E-mail Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. sterling@house.com"
                        className="w-full bg-[#050505] border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-0 rounded-lg px-4 py-3.5 text-sm text-white placeholder-white/20 font-sans transition-colors duration-300"
                      />
                    </div>

                    {/* Inquiry Type Select */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="inquiryType" className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                        Transmission Category
                      </label>
                      <select
                        id="inquiryType"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        className="w-full bg-[#050505] border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-0 rounded-lg px-4 py-3.5 text-sm text-white font-sans transition-colors duration-300 appearance-none cursor-pointer"
                        style={{
                          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='%23D4AF37' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>\")",
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 16px center",
                        }}
                      >
                        <option value="bespoke-tailoring" className="bg-[#050505] text-white">Private Bespoke Tailoring</option>
                        <option value="atelier-access" className="bg-[#050505] text-white">Atelier Vault Membership</option>
                        <option value="art-collab" className="bg-[#050505] text-white">Couture Art Collaboration</option>
                        <option value="press-inquiry" className="bg-[#050505] text-white">International Press & Curation</option>
                      </select>
                    </div>

                    {/* Message Textarea */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                        Narrative Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Describe your design intentions or fitting requirements..."
                        className="w-full bg-[#050505] border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-0 rounded-lg px-4 py-3.5 text-sm text-white placeholder-white/20 font-sans transition-colors duration-300 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 text-xs font-semibold tracking-[0.3em] uppercase bg-[#D4AF37] text-[#050505] hover:bg-[#E8C96B] transition-colors duration-500 rounded-full flex items-center justify-center gap-3 cursor-pointer shadow-[0_4px_25px_rgba(212,175,55,0.15)] disabled:opacity-50"
                      id="contact-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-black" />
                          <span>TRANSMITTING...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-black" />
                          <span>SUBMIT INQUIRY</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center py-12 flex flex-col items-center justify-center"
                    id="form-success-alert"
                  >
                    <CheckCircle className="w-16 h-16 text-[#D4AF37] mb-6 animate-pulse" />
                    <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-2">
                      — INQUIRY TRANSMITTED —
                    </span>
                    <h3 className="text-2xl font-serif text-white tracking-wide font-medium mb-4">
                      Sovereignty Authenticated
                    </h3>
                    <p className="text-xs text-[#B8B8B8] font-light font-sans max-w-sm mx-auto leading-relaxed mb-8">
                      Your transmission has bypassed the public queue and has been logged directly inside our Milan Master Atelier database. A chief representative will contact you via private channel within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-8 py-3 text-[10px] tracking-[0.25em] text-white border border-[#D4AF37]/40 hover:border-[#D4AF37] hover:bg-white/5 rounded-full uppercase transition-all duration-300"
                    >
                      Log Another Transmission
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
