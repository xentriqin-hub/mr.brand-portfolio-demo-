import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { NavItem } from "./types";

// Import premium modular components
import CustomCursor from "./components/CustomCursor";
import FloatingNavbar from "./components/FloatingNavbar";
import FullscreenHero from "./components/FullscreenHero";
import BrandPhilosophy from "./components/BrandPhilosophy";
import SignatureExperience from "./components/SignatureExperience";
import BrandStoryTimeline from "./components/BrandStoryTimeline";
import ImageShowcase from "./components/ImageShowcase";
import Craftsmanship from "./components/Craftsmanship";
import ClientExperience from "./components/ClientExperience";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  
  // Create a springy progress meter for the scroll progress bar
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [isLoading, setIsLoading] = useState(true);

  // Exclusivity loader to create anticipation and an expensive entry transition
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const navItems: NavItem[] = [
    { label: "Home", href: "#home" },
    { label: "Story", href: "#story" },
    { label: "Experience", href: "#experience" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  // Pure SVG offline film grain noise texture
  const svgNoise = `data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-center items-center select-none overflow-hidden">
        {/* Subtle radial gold glow inside loading screen */}
        <div className="absolute w-[450px] h-[450px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Minimal elegant loading logo */}
        <div className="relative text-center flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-2xl font-serif tracking-[0.4em] text-[#D4AF37] font-semibold mb-3 uppercase"
          >
            MR. BRAND
          </motion.div>
          
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 140 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
            className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-4"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[8px] tracking-[0.5em] text-[#B8B8B8] uppercase font-semibold"
          >
            HAUTE COUTURE ATELIER — EST. 1988
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#050505] text-white overflow-hidden min-h-screen selection:bg-[#D4AF37] selection:text-[#050505]">
      
      {/* 1. Global Exclusivity Film Grain Noise Texture Overlay */}
      <div
        className="fixed inset-0 z-50 pointer-events-none mix-blend-overlay opacity-[0.035]"
        style={{
          backgroundImage: `url("${svgNoise}")`,
        }}
      />

      {/* 2. Custom Interactive Spring Cursor */}
      <CustomCursor />

      {/* 3. Sliding Scroll Progress Indicator */}
      <motion.div
        className="fixed right-0 top-0 bottom-0 w-[2.5px] bg-[#D4AF37]/15 z-50 origin-top pointer-events-none hidden md:block"
      >
        <motion.div
          className="w-full h-full bg-gradient-to-b from-[#D4AF37] via-[#E8C96B] to-[#D4AF37]"
          style={{ scaleY }}
        />
      </motion.div>

      {/* 4. Luxury Ambient Background Glows */}
      <div className="absolute top-[15vh] left-[-20vw] w-[60vw] h-[60vh] rounded-full bg-[#D4AF37]/3 blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[180vh] right-[-15vw] w-[50vw] h-[50vh] rounded-full bg-[#D4AF37]/2 blur-[120px] pointer-events-none z-0" />

      {/* 5. Header Navigation */}
      <FloatingNavbar navItems={navItems} />

      {/* 6. Main Cinematic Layout Sections */}
      <main className="relative z-10 w-full" id="main-content">
        <FullscreenHero />
        <BrandPhilosophy />
        <SignatureExperience />
        <BrandStoryTimeline />
        <ImageShowcase />
        <Craftsmanship />
        <ClientExperience />
        <ContactSection />
      </main>

      {/* 7. Footer */}
      <Footer />
      
    </div>
  );
}
