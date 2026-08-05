import React from "react";
import { Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="luxury-footer"
      className="relative w-full py-12 bg-[#050505] border-t border-[rgba(212,175,55,0.18)]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center justify-between gap-8 md:flex-row">
        
        {/* Left Side: Brand name and copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a
            href="#home"
            onClick={handleBackToTop}
            className="flex items-center gap-2 group"
          >
            <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-xs font-serif tracking-[0.3em] text-white font-semibold uppercase group-hover:text-[#D4AF37] transition-colors duration-300">
              MR. BRAND
            </span>
          </a>
          <p className="text-[9px] tracking-[0.2em] text-[#B8B8B8]/40 uppercase font-sans">
            © {currentYear} HOUSE OF MR. BRAND. ALL INDIVIDUAL RIGHTS RESERVED.
          </p>
        </div>

        {/* Right Side: Exclusivity links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[9px] tracking-[0.25em] text-[#B8B8B8]/60 uppercase font-semibold">
          <a href="#" className="hover:text-[#D4AF37] transition-colors duration-300">
            TERMS OF PRIVACY
          </a>
          <span>•</span>
          <a href="#" className="hover:text-[#D4AF37] transition-colors duration-300">
            THE VAULT CODE
          </a>
          <span>•</span>
          <a href="#" className="hover:text-[#D4AF37] transition-colors duration-300">
            ATELIER BY-LAWS
          </a>
        </div>

      </div>
    </footer>
  );
}
