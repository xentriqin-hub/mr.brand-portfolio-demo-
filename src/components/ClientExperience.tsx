import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Testimonial } from "../types";

export default function ClientExperience() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      quote: "The structural shoulder mapping of Mr. Brand has given me an undeniable physical presence. Walking into a summit wearing their bespoke cashmere wool double-breasted suit feels like wear-testing structural armor. The garment commands absolute gravity.",
      author: "Lord Alistair Sterling",
      role: "Managing Director, Sterling-Vance Group",
      location: "Savile Row Salon, London",
    },
    {
      quote: "There is an unspoken, quiet, indomitable confidence built into the weight of their fabrics. Mr. Brand does not shout for attention; it commands the entire room with a calculated whisper. Perfect tailoring for the modern sovereign.",
      author: "Evelyn Vartanian",
      role: "Aesthetic Critic & Fine Collector",
      location: "Place Vendôme, Paris",
    },
    {
      quote: "The biometric pattern mapping is an absolute revelation. I received an architectural cashmere overcoat engineered precisely to my frame. The fabric drapes flawlessly, remaining immaculate even after twenty hours of transatlantic travel.",
      author: "Hiroshi Tanaka",
      role: "Principal Architect, Tanaka Laboratories",
      location: "Roppongi, Tokyo",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="experience-testimonials"
      className="relative w-full py-24 md:py-36 bg-[#0D0D0D] overflow-hidden border-b border-[rgba(212,175,55,0.08)]"
    >
      {/* Decorative luxury lighting glow */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#D4AF37]/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-xs tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-3">
            05 — THE ATELIER OPINION
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-white tracking-wide font-semibold">
            Patron Impressions
          </h2>
        </div>

        {/* Testimonial Panel */}
        <div className="relative" id="testimonial-slider-container">
          
          {/* Decorative Giant Gold Quote symbol */}
          <div className="absolute -top-12 -left-4 md:-left-12 opacity-10 font-serif text-8xl text-[#D4AF37] select-none pointer-events-none">
            “
          </div>

          <div className="relative min-h-[350px] md:min-h-[250px] flex flex-col justify-center bg-[#111111]/45 backdrop-blur-md rounded-2xl border border-[rgba(212,175,55,0.15)] p-8 md:p-14 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col justify-between h-full"
                id={`testimonial-slide-${activeIndex}`}
              >
                {/* Quote Text */}
                <p className="text-base md:text-lg font-light leading-relaxed tracking-wide text-[#B8B8B8] font-sans italic mb-8">
                  "{testimonials[activeIndex].quote}"
                </p>

                {/* Author Info */}
                <div className="border-t border-[rgba(212,175,55,0.12)] pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h4 className="text-sm tracking-[0.2em] uppercase text-white font-semibold font-serif">
                      {testimonials[activeIndex].author}
                    </h4>
                    <p className="text-xs tracking-wider text-[#B8B8B8]/70 font-light mt-0.5">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                  <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-bold uppercase border border-[#D4AF37]/20 rounded px-3 py-1 bg-[#050505]/40 backdrop-blur-sm self-start sm:self-auto">
                    {testimonials[activeIndex].location}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Luxury Toggle Indicators */}
          <div className="flex justify-between items-center mt-10">
            {/* Minimalist Slide Indicators */}
            <div className="flex gap-2.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    activeIndex === idx
                      ? "bg-[#D4AF37] w-6"
                      : "bg-[#B8B8B8]/30 hover:bg-[#B8B8B8]/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(212,175,55,0.2)] bg-[#111111]/80 hover:border-[#D4AF37] text-[#B8B8B8] hover:text-[#D4AF37] transition-all duration-300"
                aria-label="Previous Testimonial"
                id="testimonial-prev-btn"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-[rgba(212,175,55,0.2)] bg-[#111111]/80 hover:border-[#D4AF37] text-[#B8B8B8] hover:text-[#D4AF37] transition-all duration-300"
                aria-label="Next Testimonial"
                id="testimonial-next-btn"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
