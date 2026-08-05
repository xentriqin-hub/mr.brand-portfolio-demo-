import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ShowcaseImage } from "../types";

export default function ImageShowcase() {
  const images: ShowcaseImage[] = [
    {
      id: "showcase-1",
      url: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=90",
      alt: "Man in bespoke luxury black double-breasted suit",
      title: "The Sovereign Uniform",
      category: "BESPOKE AUTEUR",
      aspect: "portrait",
    },
    {
      id: "showcase-2",
      url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=90",
      alt: "Minimalist concrete luxury architecture structure",
      title: "Geometrical Blueprint",
      category: "ARCHITECTURE",
      aspect: "landscape",
    },
    {
      id: "showcase-3",
      url: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=800&q=90",
      alt: "Master tailor drafting precise chalk patterns on premium dark fabric",
      title: "Drafting Sovereignty",
      category: "HANDMADE CRAFT",
      aspect: "square",
    },
    {
      id: "showcase-4",
      url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=90",
      alt: "Elegant thoughtful man looking into the distance",
      title: "The Silent Sovereign",
      category: "FALL WINTER ATELIER",
      aspect: "portrait",
    },
  ];

  return (
    <section
      id="gallery"
      className="relative w-full py-24 md:py-36 bg-[#050505] overflow-hidden"
    >
      {/* Subtle background ambient gold glow */}
      <div className="absolute right-0 bottom-1/3 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/2 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative">
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-3">
              03 — BRAND SHOWCASE
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide font-semibold">
              The Visual Manifesto
            </h2>
          </div>
          <p className="text-sm font-light text-[#B8B8B8] max-w-sm tracking-wide leading-relaxed font-sans">
            A luxury editorial capturing the tactile power, geometry, and unyielding stature of our signature collections.
          </p>
        </div>

        {/* Asymmetric Magazine-Style Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start" id="gallery-grid">
          
          {/* Card 1: Portait, left hand side (6 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
            className="md:col-span-6 group cursor-pointer"
            id="gallery-card-1"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.12)] bg-[#111111] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              {/* Image with slow hover zoom and fade overlay */}
              <motion.img
                src={images[0].url}
                alt={images[0].alt}
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                referrerPolicy="no-referrer"
              />
              {/* Glassmorphic hover content overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 md:p-10 pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-semibold mb-2">
                  {images[0].category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif text-white tracking-wide font-medium">
                    {images[0].title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Landscape, right hand side top (6 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="md:col-span-6 md:mt-16 group cursor-pointer"
            id="gallery-card-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.12)] bg-[#111111] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <motion.img
                src={images[1].url}
                alt={images[1].alt}
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 flex-grow pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-semibold mb-2">
                  {images[1].category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif text-white tracking-wide font-medium">
                    {images[1].title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Square, left hand side bottom (5 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
            className="md:col-span-5 md:-mt-10 group cursor-pointer"
            id="gallery-card-3"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.12)] bg-[#111111] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <motion.img
                src={images[2].url}
                alt={images[2].alt}
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-semibold mb-2">
                  {images[2].category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif text-white tracking-wide font-medium">
                    {images[2].title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Portrait, right hand side bottom (7 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.15 }}
            className="md:col-span-7 md:mt-6 group cursor-pointer"
            id="gallery-card-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[rgba(212,175,55,0.12)] bg-[#111111] shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <motion.img
                src={images[3].url}
                alt={images[3].alt}
                className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8 md:p-10 pointer-events-none">
                <span className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-semibold mb-2">
                  {images[3].category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif text-white tracking-wide font-medium">
                    {images[3].title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
