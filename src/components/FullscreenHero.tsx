import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ArrowRight } from "lucide-react";

export default function FullscreenHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse move for spotlight lighting effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate normalized position relative to the hero section
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Self-contained high-performance 60FPS golden particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle class
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      fadeSpeed: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = -Math.random() * 0.3 - 0.05; // upward drift
        this.alpha = Math.random() * 0.5 + 0.1;
        this.fadeSpeed = Math.random() * 0.003 + 0.001;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Reset particle if it drifts off top or sides
        if (this.y < 0 || this.x < 0 || this.x > width) {
          this.x = Math.random() * width;
          this.y = height + 10;
          this.alpha = 0.1;
        }

        // Cycle opacity for a shimmer effect
        this.alpha += this.speedX > 0 ? this.fadeSpeed : -this.fadeSpeed;
        if (this.alpha <= 0) {
          this.alpha = 0.1;
          this.fadeSpeed = -this.fadeSpeed;
        } else if (this.alpha >= 0.7) {
          this.alpha = 0.7;
          this.fadeSpeed = -this.fadeSpeed;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // Golden color matching theme #D4AF37
        context.fillStyle = `rgba(212, 175, 55, ${this.alpha})`;
        context.shadowBlur = this.size * 3;
        context.shadowColor = "#D4AF37";
        context.fill();
        context.restore();
      }
    }

    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & update particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-[#050505] select-none"
    >
      {/* Background canvas particle layer */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Layered cinematic ambient glow (Slow pulsing static light) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] rounded-full bg-gradient-radial from-[#D4AF37]/5 via-transparent to-transparent opacity-60 blur-3xl pointer-events-none z-1 animate-pulse" style={{ animationDuration: '8s' }} />

      {/* Interactive mouse-follow spotlight overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-1 opacity-45 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212, 175, 55, 0.08) 0%, rgba(0, 0, 0, 0) 80%)`,
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Monogram or subtle crown/icon badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="text-[10px] tracking-[0.5em] text-[#D4AF37] uppercase font-semibold border border-[#D4AF37]/20 px-4 py-1.5 rounded-full bg-[#0D0D0D]/50 backdrop-blur-sm">
            Bespoke Haute Couture
          </span>
        </motion.div>

        {/* Oversized Brand title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-9xl font-serif tracking-[0.25em] text-white font-bold mb-4 relative"
        >
          MR. BRAND
        </motion.h1>

        {/* Luxury animated letter spacer/line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
          className="h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
          className="text-sm sm:text-base md:text-lg font-light tracking-[0.15em] text-[#B8B8B8] max-w-xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Crafting confidence through timeless fashion and modern elegance.
        </motion.p>

        {/* Interactive Luxury Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-5 items-center w-full sm:w-auto"
        >
          {/* Explore button with border shimmer glow */}
          <button
            onClick={() => handleScrollTo("experience")}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full sm:w-auto px-10 py-4 text-xs font-semibold tracking-[0.3em] uppercase bg-[#0D0D0D] border border-[#D4AF37]/45 text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-[#050505] transition-all duration-500 shadow-[0_4px_20px_rgba(212,175,55,0.05)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.25)] relative overflow-hidden group"
            id="hero-btn-explore"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:animate-shimmer" />
          </button>

          {/* Our Story secondary button */}
          <button
            onClick={() => handleScrollTo("story")}
            className="w-full sm:w-auto px-10 py-4 text-xs font-semibold tracking-[0.3em] uppercase bg-transparent text-white border border-transparent hover:border-white/20 hover:bg-white/5 rounded-full transition-all duration-500"
            id="hero-btn-story"
          >
            Our Story
          </button>
        </motion.div>
      </div>

      {/* Luxury scroll indicator at the bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer z-10 group"
        onClick={() => handleScrollTo("story")}
        id="hero-scroll-indicator"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-[#B8B8B8]/60 group-hover:text-[#D4AF37] transition-colors duration-300">
          Scroll to enter
        </span>
        <div className="w-[1.5px] h-12 bg-gradient-to-b from-[#D4AF37]/40 to-transparent relative overflow-hidden rounded-full">
          {/* Animated scrolling dot element */}
          <motion.div
            className="absolute top-0 left-0 w-full h-1/3 bg-[#D4AF37] rounded-full"
            animate={{
              y: ["0%", "200%", "0%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
