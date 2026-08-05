import { motion } from "motion/react";
import { CraftsmanshipPillar } from "../types";

export default function Craftsmanship() {
  const pillars: CraftsmanshipPillar[] = [
    {
      title: "Architectural Drafting",
      description: "Calculated meticulously for human motion, our drafts map bone-structure gravity, molding silhouettes that float over the frame rather than resting on it."
    },
    {
      title: "Grade-A Weaving",
      description: "Sourcing only the premium top 0.01% raw Mongolian Cashmere and unblemished worsted Vicuña, we weave indestructible, heat-shielding fabric assets."
    },
    {
      title: "Handwork Sovereignty",
      description: "Each bespoke blazer requires over forty hours of concentrated hand-stitching by a single master-tailor, aligning patterns down to the millimeter."
    }
  ];

  return (
    <section
      id="craftsmanship"
      className="relative w-full py-24 md:py-36 bg-[#050505] overflow-hidden border-b border-[rgba(212,175,55,0.08)]"
    >
      {/* Decorative luxury gradient glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#D4AF37]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Left Column: Typography & Pillars (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] tracking-[0.4em] text-[#D4AF37] uppercase font-semibold mb-3">
              04 — CRAFTSMANSHIP
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white font-medium tracking-wide leading-tight mb-8">
              The Architecture of Tailoring
            </h2>

            {/* Custom interactive golden divider (animates when in view) */}
            <div className="relative w-full h-[1px] bg-gradient-to-r from-[#D4AF37]/10 via-[#D4AF37]/30 to-transparent mb-10 overflow-hidden">
              <motion.div
                initial={{ left: "-100%" }}
                whileInView={{ left: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 w-1/3 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
              />
            </div>

            {/* Structured Minimal Content Pillars */}
            <div className="space-y-8">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="group"
                >
                  <h3 className="text-sm tracking-[0.25em] text-[#D4AF37] uppercase font-semibold mb-2 flex items-center gap-3">
                    <span className="font-serif text-[11px] text-[#B8B8B8]/40">0{index + 1}</span>
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-light text-[#B8B8B8] leading-relaxed pl-6 border-l border-white/5 group-hover:border-[#D4AF37] transition-all duration-500">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Massive Luxury Showcase Image (7 columns) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
            id="craftsmanship-image-container"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[rgba(212,175,55,0.18)] bg-[#111111] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] group">
              {/* Luxury Craft Image (Unsplash tailoring details) */}
              <motion.img
                src="https://images.unsplash.com/photo-1593030103066-0093718efeb9?auto=format&fit=crop&w=1100&q=90"
                alt="Master tailor inspects cashmere fabric weave under golden light"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              
              {/* Corner accent vectors */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#D4AF37]/50" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#D4AF37]/50" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#D4AF37]/50" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#D4AF37]/50" />

              {/* Float-badge details */}
              <div className="absolute bottom-6 left-6 bg-[#050505]/90 backdrop-blur-md border border-[rgba(212,175,55,0.2)] rounded-lg px-4 py-2 text-[9px] tracking-[0.25em] text-white uppercase pointer-events-none">
                ATELIER VERIFICATION : PASS
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
