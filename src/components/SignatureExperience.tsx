import { motion } from "motion/react";
import { Sparkles, Compass, Award } from "lucide-react";
import { ExperienceCard } from "../types";

export default function SignatureExperience() {
  const experiences: ExperienceCard[] = [
    {
      id: "premium-experience",
      title: "Premium Experience",
      tagline: "Bespoke Personal Curation",
      description: "An exclusive mapping of your character into customized structural fits. We design around your individual lifestyle.",
      details: ["Private Studio Dressing", "Atelier Consultations", "Lifetime Silhouette Archive"],
    },
    {
      id: "modern-fashion",
      title: "Modern Fashion",
      tagline: "Structural Brutalist Cuts",
      description: "Sleek contours and geometric tailoring fused with avant-garde modern silhouettes for the contemporary pioneer.",
      details: ["Sharp Structured Shoulders", "Monochrome Masterpieces", "Hidden Ingress Seaming"],
    },
    {
      id: "timeless-elegance",
      title: "Timeless Elegance",
      tagline: "Indestructible Legacy Assets",
      description: "Heirlooms fabricated with premium vicuña wool and high-grade thread seams that stand impervious to transient trends.",
      details: ["Custom Golden Thread Stitches", "Loro Piana Cashmere Bases", "Exclusive Signature Linings"],
    },
  ];

  // Map icon based on card index
  const renderIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
      case 1:
        return <Compass className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Award className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-36 bg-[#050505] overflow-hidden"
    >
      {/* Decorative center luxury lighting glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vh] rounded-full bg-[#D4AF37]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-xs tracking-[0.4em] uppercase text-[#D4AF37] font-semibold mb-4"
          >
            — THE SIGNATURE EXPERIENCE —
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-serif text-white tracking-wide font-semibold leading-tight"
          >
            Form. Structure. Sovereignty.
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-[#D4AF37] mx-auto mt-6"
          />
        </div>

        {/* 3-Column Luxury Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -12,
                boxShadow: "0 25px 50px -12px rgba(212, 175, 55, 0.08)",
                borderColor: "rgba(212, 175, 55, 0.55)",
              }}
              className="group relative flex flex-col justify-between p-8 md:p-10 rounded-2xl bg-[#111111]/45 backdrop-blur-md border border-[rgba(212,175,55,0.18)] transition-all duration-500 overflow-hidden interactive-card"
              id={`experience-card-${exp.id}`}
            >
              {/* Subtle background card hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/[0.015] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Shimmering Top border */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-x-full group-hover:translate-x-full" style={{ animationDuration: '3s' }} />

              {/* Card Header Content */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(212,175,55,0.2)] bg-[#050505] group-hover:border-[#D4AF37] transition-colors duration-500">
                    {renderIcon(index)}
                  </div>
                  <span className="text-[10px] tracking-[0.3em] text-[#B8B8B8]/40 font-mono">
                    0{index + 1} // PRESTIGE
                  </span>
                </div>

                <h3 className="text-2xl font-serif text-white font-medium tracking-wide mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {exp.title}
                </h3>
                <p className="text-[11px] tracking-[0.25em] text-[#D4AF37] uppercase font-semibold mb-6">
                  {exp.tagline}
                </p>

                {/* Horizontal Divider */}
                <div className="h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/15 to-transparent mb-6" />

                <p className="text-sm font-light leading-relaxed text-[#B8B8B8] mb-8 font-sans">
                  {exp.description}
                </p>
              </div>

              {/* Card Footer Features List */}
              <ul className="space-y-3.5 mt-auto">
                {exp.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-xs tracking-wider text-white/80 font-light font-sans">
                    {/* Small exquisite gold ring */}
                    <div className="w-1.5 h-1.5 rounded-full border border-[#D4AF37] flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
