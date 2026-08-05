import { motion } from "motion/react";
import { PhilosophyMetric } from "../types";

export default function BrandPhilosophy() {
  const metrics: PhilosophyMetric[] = [
    { value: "01", label: "PUREST MATERIALS" },
    { value: "02", label: "BESPOKE MASTER CRAFT" },
    { value: "03", label: "TIMELESS CHARACTER" },
  ];

  return (
    <section
      id="story"
      className="relative w-full py-24 md:py-36 bg-[#0D0D0D] border-y border-[rgba(212,175,55,0.08)] overflow-hidden"
    >
      {/* Decorative luxury lighting glow from right corner */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] rounded-full bg-[#D4AF37]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top visual divider element */}
        <div className="flex items-center gap-4 mb-16 opacity-80">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-semibold">
            01 — ORIGIN & CONVICTION
          </span>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
        </div>

        {/* Massive Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading (5 columns on desktop) */}
          <div className="lg:col-span-5 relative">
            {/* Elegant vertical accent line on left */}
            <div className="absolute -left-6 md:-left-10 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/20 to-transparent" />

            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 0.5, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-3"
            >
              The Design Creed
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl font-serif text-white font-semibold leading-[1.1] tracking-wide"
            >
              Belief in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E8C96B] to-[#D4AF37]">
                Uncompromised
              </span>{" "}
              Sovereignty.
            </motion.h2>

            <div className="mt-8 flex gap-3 text-[10px] tracking-[0.25em] text-[#B8B8B8]/60 uppercase">
              <span>MILAN</span>
              <span>•</span>
              <span>PARIS</span>
              <span>•</span>
              <span>LONDON</span>
            </div>
          </div>

          {/* Right Column: Narrative & Metrics (7 columns on desktop) */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg md:text-xl font-light leading-relaxed text-white tracking-wide font-sans">
                At Mr. Brand, we reject the volatile cycles of transient trends. True style is not an
                outspoken clamor; it is an understated, indomitable presence. We design clothing as
                modern armor for the discerning gentleman—sculpting silhouette, weight, and confidence.
              </p>
              <p className="text-sm md:text-base font-light leading-relaxed text-[#B8B8B8] tracking-wide">
                Every customized cut is an architectural blueprint of sophistication. Fabricating with
                the world's most elite grade-A cashmere, vicuña, and structured virgin wool, we fuse
                the centuries-old precision of Italian master-tailoring with structural, brutalist lines.
                The resulting garment stands as an heirloom of unyielding power.
              </p>
            </motion.div>

            {/* Separator line */}
            <div className="h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/20 via-[#D4AF37]/5 to-transparent" />

            {/* Subtle Luxury Metrics list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                  className="flex flex-col gap-2 relative pl-4 group"
                >
                  {/* Miniature vertical border indicator */}
                  <div className="absolute left-0 top-1 bottom-1 w-[2px] bg-[#D4AF37]/25 group-hover:bg-[#D4AF37] transition-colors duration-500" />

                  <span className="text-xl md:text-2xl font-serif text-[#D4AF37] font-semibold tracking-widest">
                    {metric.value}
                  </span>
                  <span className="text-[9px] tracking-[0.25em] text-[#B8B8B8] font-semibold uppercase leading-tight">
                    {metric.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
