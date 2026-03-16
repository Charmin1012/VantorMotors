import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { name: "HOME", href: "/" },
  { name: "EXPERIENCE", href: "/experience" },
  { name: "ABOUT", href: "/about" },
  { name: "CONTACT", href: "/contact" }
];


const MODELS = [
  { id: 1, name: "McLaren Artura", tag: "Hybrid Supercar", link: "/model/artura", image: "/car-menu-images/artura/artura.png" },
  { id: 2, name: "McLaren 750S Spider", tag: "Open-Air Supercar", link: "/model/spider", image: "/car-menu-images/spider/spider.png" },
  { id: 3, name: "McLaren W1", tag: "Ultimate Series", link: "/model/w1", image: "/car-menu-images/w1/w1.png" },
];

export default function Header() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isModelsOpen, setIsModelsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hoveredModel, setHoveredModel] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setScrolled(currentScrollY > 40);
    if (currentScrollY > 100 && currentScrollY > lastScrollY) {
      setIsVisible(false);
      setIsModelsOpen(false);
      setIsMobileOpen(false);
    } else if (currentScrollY < lastScrollY || currentScrollY < 50) {
      setIsVisible(true);
    }
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu or models panel open
  useEffect(() => {
    document.body.style.overflow = (isMobileOpen || isModelsOpen) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen, isModelsOpen]);

  return (
    <>
      {/* ── HEADER BAR ─────────────────────────────────────────────────── */}
      <motion.header
        animate={{ y: isVisible ? 0 : "-110%" }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-[#0d0d0d]/95 backdrop-blur-md border-b border-orange-500/10" : "bg-transparent"
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">

          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex-shrink-0 flex items-baseline gap-2 group bg-transparent border-none cursor-pointer"
          >
            <span className="font-black text-[22px] tracking-tight text-white group-hover:text-orange-400 transition-colors duration-300">
              VANTOR
            </span>
            <span className="text-[11px] tracking-[0.35em] uppercase text-orange-500/70 font-semibold">
              Motors
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10 flex-1 justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-orange-100/50 hover:text-white text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 group"
              >
                {link.name}
                <span className="absolute bottom-[-2px] left-0 w-full h-px bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
            <button className="text-orange-100/35 hover:text-orange-100/70 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 bg-transparent border-none cursor-pointer">
              EN / IN
            </button>
            <button
              onClick={() => setIsModelsOpen((p) => !p)}
              className={`flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase px-6 py-2.5 border transition-all duration-200 cursor-pointer ${isModelsOpen
                  ? "bg-orange-500 border-orange-500 text-black"
                  : "bg-transparent border-orange-500/30 text-orange-100/70 hover:border-orange-500 hover:text-white"
                }`}
            >
              Models
              <motion.svg
                animate={{ rotate: isModelsOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="w-3.5 h-3.5"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-orange-100/70 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer"
            onClick={() => setIsMobileOpen((p) => !p)}
          >
            <motion.div animate={isMobileOpen ? "open" : "closed"} className="w-6 flex flex-col gap-[5px]">
              <motion.span
                variants={{ open: { rotate: 45, y: 7 }, closed: { rotate: 0, y: 0 } }}
                className="block h-px w-full bg-current transition-all"
              />
              <motion.span
                variants={{ open: { opacity: 0, x: -8 }, closed: { opacity: 1, x: 0 } }}
                className="block h-px w-full bg-current transition-all"
              />
              <motion.span
                variants={{ open: { rotate: -45, y: -7 }, closed: { rotate: 0, y: 0 } }}
                className="block h-px w-full bg-current transition-all"
              />
            </motion.div>
          </button>
        </div>
      </motion.header>

      {/* ── DESKTOP MODELS PANEL ───────────────────────────────────────── */}
      <AnimatePresence>
        {isModelsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[45] bg-black/40"
              onClick={() => setIsModelsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed top-0 right-0 h-full z-[46] w-[480px] bg-[#0d0d0d] border-l border-orange-500/10 flex flex-col"
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-10 pt-8 pb-6 border-b border-orange-500/8">
                <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-orange-500">
                  Our Models
                </span>
                <button
                  onClick={() => setIsModelsOpen(false)}
                  className="text-orange-100/30 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer p-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Model list */}
              <div className="flex-1 flex flex-col justify-center px-10 py-8">
                {MODELS.map((model, i) => (
                  <motion.div
                    key={model.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 + 0.15, duration: 0.35 }}
                    className="relative border-b border-orange-500/8 last:border-b-0 overflow-hidden"
                    onMouseEnter={() => setHoveredModel(model)}
                    onMouseLeave={() => setHoveredModel(null)}
                  >
                    <button
                      onClick={() => { navigate(model.link); setIsModelsOpen(false); }}
                      className="w-full flex items-center justify-between py-8 group cursor-pointer bg-transparent border-none text-left"
                    >
                      {/* Text */}
                      <motion.div
                        animate={{ x: hoveredModel?.id === model.id ? 140 : 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <h3 className="text-white font-black text-[22px] uppercase tracking-wide leading-none mb-1.5 group-hover:text-orange-400 transition-colors duration-200">
                          {model.name}
                        </h3>
                        <p className="text-orange-100/30 text-[11px] tracking-[0.2em] uppercase font-semibold">
                          {model.tag}
                        </p>
                      </motion.div>

                      {/* Arrow */}
                      <motion.span
                        animate={{ x: hoveredModel?.id === model.id ? 0 : 8, opacity: hoveredModel?.id === model.id ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-orange-500 flex-shrink-0"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.span>

                      {/* Sliding car image */}
                      <motion.div
                        className="absolute left-0 top-0 h-full w-[130px] pointer-events-none"
                        animate={{ x: hoveredModel?.id === model.id ? 0 : "-100%" }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <img src={model.image} alt={model.name} className="w-full h-full object-contain" />
                      </motion.div>
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Panel footer */}
              <div className="px-10 pb-10 border-t border-orange-500/8 pt-6">
                <p className="text-orange-100/25 text-[11px] tracking-[0.15em] leading-[1.7] mb-5">
                  Authorized McLaren dealer. Private sales, configuration, and worldwide delivery.
                </p>
                <button className="w-full bg-orange-500 hover:bg-orange-400 text-black font-black text-[11px] tracking-[0.2em] uppercase py-4 transition-colors duration-200 border-none cursor-pointer">
                  START AN ENQUIRY
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── MOBILE MENU ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-y-0 left-0 z-[56] w-[300px] bg-[#0d0d0d] border-r border-orange-500/10 flex flex-col pt-[88px] pb-10 px-8 lg:hidden"
            >
              {/* Logo in mobile */}
              <div className="flex items-baseline gap-2 mb-12">
                <span className="font-black text-[20px] text-white">VANTOR</span>
                <span className="text-[10px] tracking-[0.35em] uppercase text-orange-500/60 font-semibold">Motors</span>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col gap-1 mb-10">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={`/${link.href}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 + 0.1 }}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-orange-100/55 hover:text-white text-[13px] font-semibold tracking-[0.2em] uppercase py-3 border-b border-orange-500/6 transition-colors duration-200"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              {/* Mobile models list */}
              <div className="flex-1">
                <p className="text-orange-500 text-[10px] tracking-[0.3em] uppercase font-semibold mb-5">Models</p>
                <div className="flex flex-col gap-1">
                  {MODELS.map((model, i) => (
                    <motion.button
                      key={model.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 + 0.3 }}
                      onClick={() => { navigate(model.link); setIsMobileOpen(false); }}
                      className="flex items-center justify-between py-3.5 border-b border-orange-500/6 cursor-pointer bg-transparent border-x-0 border-t-0 text-left group"
                    >
                      <div>
                        <p className="text-white font-bold text-[14px] tracking-wide group-hover:text-orange-400 transition-colors duration-200">{model.name}</p>
                        <p className="text-orange-100/25 text-[10px] tracking-[0.15em] uppercase">{model.tag}</p>
                      </div>
                      <svg className="w-4 h-4 text-orange-500/30 group-hover:text-orange-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <button className="w-full bg-orange-500 hover:bg-orange-400 text-black font-black text-[11px] tracking-[0.2em] uppercase py-4 transition-colors duration-200 border-none cursor-pointer mt-6">
                MAKE AN ENQUIRY
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}