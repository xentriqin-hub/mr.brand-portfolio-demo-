import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, ChevronRight } from "lucide-react";
import { TimelineMilestone } from "../types";

export default function BrandStoryTimeline() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const milestones: TimelineMilestone[] = [
    {
      year: "1988",
      title: "The Atelier Inception",
      description: "Mr. Brand opened his inaugural closed-door dressing chambers in Milan, strictly catering to international heads of state, diplomats, and iconic artists. This established our dedication to structural shoulders and unyielding fabric gravity.",
      details: "Dressing only 50 patrons in its first decade, the brand curated character profiles rather than clothing, establishing its signature design creed."
    },
    {
      year: "2002",
      title: "Parisian Architectural Debut",
      description: "Unveiling our first conceptual haute couture showcase during Paris Fashion Week. The collection challenged traditional drapery by fusing brutalist geometric lines with the soft fluidity of grade-A Loro Piana cashmere.",
      details: "Critically acclaimed as 'structural poetry', this debut firmly cemented Mr. Brand as a visionary house that dictates form rather than following style."
    },
    {
      year: "2014",
      title: "Transatlantic Sovereignty",
      description: "Establishing private viewing salons in London's Savile Row and Manhattan's Upper East Side. We introduced the Lifetime Silhouette Archive, cataloging exact biometric measurements and lifestyle profiles of our private circles.",
      details: "Our pattern database became a secure physical vault of our patrons' legacies, ensuring garments ordered from anywhere in the world fit with flawless architectural drape."
    },
    {
      year: "2026",
      title: "Couture Futurism & Modern Legacy",
      description: "Unveiling our custom generative design simulation and high-resolution biometric modeling. The house merges ancient tailoring precision with progressive technologies to design clothing that stands immune to the passage of time.",
      details: "Ensuring every bespoke asset is drafted, constructed, and simulated with absolute mathematical precision before the master-tailor places the first golden thread stitch."
    }
  ];

  return (
    <section
      id="story-timeline"
      className="relative w-full py-24 md:py-36 bg-[#0D0D0D] border-b border-[rgba(212,175,55,0.08)] overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute left-0 bottom-1/4 w-[350px] h-[350px] rounded-full bg-[#D4AF37]/2 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 md:mb-28 gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-3">
              02 — THE NARRATIVE ARC
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide font-semibold">
              The Evolution of Style
            </h2>
          </div>
          <div className="text-[#B8B8B8] text-sm font-light max-w-xs tracking-wide">
            Four decades of uncompromising pursuit, sculpting a legacy that resides beyond the horizon of time.
          </div>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 md:pl-12 border-l border-[rgba(212,175,55,0.18)] ml-4 md:ml-8 space-y-16">
          
          {/* Vertical Golden Progress Glow Line */}
          <div className="absolute left-[-1.5px] top-0 bottom-10 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/50 to-transparent pointer-events-none" />

          {milestones.map((milestone, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: index * 0.15 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative group cursor-default"
                id={`timeline-milestone-${milestone.year}`}
              >
                {/* Timeline node circle with pulse */}
                <div className="absolute left-[-31px] md:left-[-55px] top-2 flex items-center justify-center w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#D4AF37] z-10 transition-transform duration-300 group-hover:scale-125">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Golden radial background pulse on hover */}
                  <div className="absolute w-8 h-8 rounded-full bg-[#D4AF37]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                  
                  {/* Year display column */}
                  <div className="lg:col-span-3 flex flex-row items-center gap-4 lg:flex-col lg:items-start lg:gap-0">
                    <span className="text-4xl md:text-5xl font-serif font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-br from-white to-[#B8B8B8] group-hover:from-[#E8C96B] group-hover:to-[#D4AF37] transition-all duration-500">
                      {milestone.year}
                    </span>
                    <span className="text-[9px] tracking-[0.25em] text-[#D4AF37] uppercase font-bold py-1 px-2 border border-[#D4AF37]/15 rounded-md bg-[#111111]/40 backdrop-blur-sm mt-1">
                      EPOCH {index + 1}
                    </span>
                  </div>

                  {/* Narrative details column */}
                  <div className="lg:col-span-9">
                    <h3 className="text-xl md:text-2xl font-serif text-white font-medium tracking-wide mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                      {milestone.title}
                    </h3>
                    
                    <p className="text-sm font-light leading-relaxed text-[#B8B8B8] max-w-2xl font-sans mb-4">
                      {milestone.description}
                    </p>

                    {/* Expandable details container on hover */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isHovered ? "auto" : 0,
                        opacity: isHovered ? 1 : 0
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden bg-[#111111]/40 border-l-2 border-[#D4AF37] rounded-r-lg max-w-2xl"
                    >
                      <div className="p-4 text-xs font-light text-[#B8B8B8]/80 leading-relaxed font-sans italic">
                        {milestone.details}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
