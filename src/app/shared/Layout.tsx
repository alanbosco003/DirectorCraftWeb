import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useInView } from "motion/react";
import { Wand2, Github, Play } from "lucide-react";

export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 22 }}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/[0.08] text-violet-300 text-xs uppercase tracking-widest mb-5"
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </div>
  );
}

function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute rounded-full"
        style={{
          top: "-150px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "900px",
          height: "700px",
          background: "radial-gradient(ellipse, rgba(109,40,217,0.13) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          top: "40%",
          right: "-150px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(88,28,135,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          bottom: "0",
          left: "-100px",
          width: "700px",
          height: "500px",
          background: "radial-gradient(ellipse, rgba(76,29,149,0.1) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}

const HOME_NAV = [
  { label: "Features", href: "#features" },
  { label: "Modules", href: "#modules" },
  { label: "Technology", href: "#technology" },
  { label: "Architecture", href: "#architecture" },
  { label: "Docs", href: "/docs" },
];

const DOCS_NAV = [
  { label: "Overview", href: "/docs#overview" },
  { label: "Workflow", href: "/docs#workflow" },
  { label: "Pipeline", href: "/docs#pipeline" },
  { label: "Tools", href: "/docs#tools" },
  { label: "Home", href: "/" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isDocs = pathname.startsWith("/docs");
  const navItems = isDocs ? DOCS_NAV : HOME_NAV;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/[0.06] bg-[#08080F]/85 backdrop-blur-2xl" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.5)]">
            <Wand2 className="w-4 h-4 text-white" />
          </div>
          <span
            className="font-semibold text-white tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            DirectorCraftAI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#8885AA]">
          {navItems.map((item) =>
            item.href.startsWith("#") ? (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-white transition-colors duration-200"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="hover:text-white transition-colors duration-200"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#"
            className="hidden sm:flex items-center gap-1.5 text-sm text-[#8885AA] hover:text-white transition-colors duration-200"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          {!isDocs && (
            <Link
              to="/docs"
              className="hidden sm:flex items-center gap-1.5 text-sm text-[#8885AA] hover:text-white transition-colors duration-200"
            >
              Documentation
            </Link>
          )}
          <a
            href="#"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all duration-200 hover:shadow-[0_0_24px_rgba(124,58,237,0.45)]"
          >
            <Play className="w-3.5 h-3.5" />
            Live Demo
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center">
              <Wand2 className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold text-white text-sm" style={{ fontFamily: "var(--font-display)" }}>
              DirectorCraftAI
            </span>
            <span className="text-[#2E2C50] text-sm hidden sm:block">
              — The AI Director for Cinematic Storytelling
            </span>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-5 text-sm text-[#3A3860]">
            {["Features", "Modules", "Technology", "Architecture", "Docs", "GitHub"].map((item) => (
              <Link
                key={item}
                to={item === "Docs" ? "/docs" : `/#${item.toLowerCase()}`}
                className="hover:text-[#8885AA] transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="text-xs text-[#2E2C50]" style={{ fontFamily: "var(--font-mono)" }}>
            MIT License · 2025
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-[#08080F] text-[#EEEAFF] overflow-x-hidden"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <AmbientBackground />
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
