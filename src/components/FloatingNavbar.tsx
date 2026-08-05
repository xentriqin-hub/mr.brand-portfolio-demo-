import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Shield } from "lucide-react";
import { NavItem } from "../types";

interface FloatingNavbarProps {
  navItems: NavItem[];
}

export default function FloatingNavbar({ navItems }: FloatingNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background shift threshold
      setIsScrolled(window.scrollY > 50);

      // Simple active section detection
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const targetId = item.href.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(targetId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      setIsMobileMenuOpen(false);
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setActiveSection(targetId);
    }
  };

  return (
    <>
      <motion.header
        id="luxury-navbar"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? "py-4 bg-[#050505]/85 backdrop-blur-xl border-b border-[rgba(212,175,55,0.12)] shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "py-6 bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="flex items-center gap-2.5 group relative"
            id="nav-logo"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-colors duration-500 overflow-hidden">
              <Shield className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/0 via-[#D4AF37]/10 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            <span
              className="text-lg md:text-xl font-serif tracking-[0.3em] uppercase text-white font-semibold group-hover:text-[#D4AF37] transition-colors duration-500"
            >
              MR. BRAND
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10" id="desktop-nav">
            {navItems.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive = activeSection === targetId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative text-xs font-semibold tracking-[0.25em] uppercase transition-colors duration-500 py-2 ${
                    isActive ? "text-[#D4AF37]" : "text-[#B8B8B8] hover:text-white"
                  }`}
                  id={`nav-link-${targetId}`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#E8C96B]"
                      style={{ originX: 0.5 }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Hamburger Menu Mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-full border border-[rgba(212,175,55,0.2)] bg-[#0D0D0D]/80 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all duration-300"
            aria-label="Toggle Menu"
            id="mobile-menu-trigger"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            className="fixed inset-0 z-30 md:hidden bg-[#050505]/98 backdrop-blur-2xl flex flex-col justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Subtle background luxury glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

            <div className="flex flex-col items-center gap-8 z-10">
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-semibold mb-4 opacity-60">
                — EXCLUSIVITY —
              </span>
              {navItems.map((item, index) => {
                const targetId = item.href.replace("#", "");
                const isActive = activeSection === targetId;

                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`text-xl font-serif tracking-[0.2em] uppercase transition-colors duration-300 relative py-2 ${
                      isActive ? "text-[#D4AF37]" : "text-[#B8B8B8] hover:text-white"
                    }`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    id={`mobile-nav-link-${targetId}`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/4 right-1/4 h-[1px] bg-[#D4AF37]" />
                    )}
                  </motion.a>
                );
              })}
            </div>

            {/* Quote details */}
            <motion.div
              className="absolute bottom-12 text-center text-[10px] tracking-[0.3em] text-[#B8B8B8]/40 uppercase z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              MR. BRAND EST. 2026
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
