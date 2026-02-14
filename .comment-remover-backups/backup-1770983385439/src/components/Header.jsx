// src/components/Header.jsx
import React, { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModelsOpen, setIsModelsOpen] = useState(false);
  const [isMobileModelsOpen, setIsMobileModelsOpen] = useState(false);
  
  // Scroll states
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const headerRef = useRef(null);

  const models = [
    { id: 1, name: "V8 Hyper", image: "🚀", desc: "Flagship supercar" },
    { id: 2, name: "X1 Roadster", image: "⚡", desc: "Electric beast" },
    { id: 3, name: "S7 Sedan", image: "🏎️", desc: "Luxury performance" },
    { id: 4, name: "T5 Truck", image: "🚚", desc: "Cyber utility" },
    { id: 5, name: "R3 Coupe", image: "🔥", desc: "Mid-engine monster" },
    { id: 6, name: "E4 EV", image: "🌩️", desc: "Sustainable speed" },
  ];

  // Scroll handler for hide/show behavior
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    
    // Hide when scrolling down past 100px, show when scrolling up
    if (currentScrollY > 100 && currentScrollY > lastScrollY) {
      setIsVisible(false);
    } else if (currentScrollY < lastScrollY || currentScrollY < 50) {
      setIsVisible(true);
    }
    
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close menus on scroll
  useEffect(() => {
    if (!isVisible) {
      setIsMenuOpen(false);
      setIsModelsOpen(false);
      setIsMobileModelsOpen(false);
    }
  }, [isVisible]);

  const openModels = useCallback(() => setIsModelsOpen(true), []);
  const closeModels = useCallback(() => setIsModelsOpen(false), []);
  const toggleModels = useCallback(() => setIsModelsOpen(prev => !prev), []);
  const openMobileModels = useCallback(() => {
    setIsMobileModelsOpen(true);
    setIsMenuOpen(false);
  }, []);
  const closeMobileModels = useCallback(() => setIsMobileModelsOpen(false), []);

  // Animation variants (unchanged)
  const panelVariants = {
    hidden: { height: 0, opacity: 0, y: 0 },
    visible: {
      height: "100vh",
      opacity: 1,
      y: 0,
      transition: {
        height: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
        opacity: { duration: 0.3 }
      }
    },
    exit: { height: 0, opacity: 0, transition: { duration: 0.3 } }
  };

  const mobilePanelVariants = {
    hidden: { x: "100%" },
    visible: {
      x: 0,
      transition: { x: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } }
    },
    exit: { x: "100%", transition: { duration: 0.3 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { x: 600, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.1, ease: "easeOut" }
    }
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  // Header motion variants for smooth slide up/down
  const headerVariants = {
    visible: {
      y: 0,
      transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
    },
    hidden: {
      y: "-100%",
      transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <>
      <motion.header 
        ref={headerRef}
        variants={headerVariants}
        animate={isVisible ? "visible" : "hidden"}
        className="fixed left-0 w-full h-27 lg:h-36 z-50"
      >
        <div className="w-full mx-auto px-6 lg:px-8 h-full relative z-10 -top-6">
          <div className="flex items-center justify-between h-full gap-7">
            {/* Logo - HARDCODED McLaren orange */}
            <div className="flex-shrink-0 group">
              <div className="flex items-baseline space-x-2">
                <div className="font-black text-2xl md:text-2xl tracking-tight bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-all duration-500">
                  Vantor
                </div>
                <div className="font-mono text-sm md:text-sm tracking-widest uppercase opacity-80 text-orange-200/80">
                  Motors
                </div>
              </div>
              <div className="w-16 h-0.5 bg-gradient-to-r from-orange-400 to-transparent rounded-full mt-1 opacity-60"></div>
            </div>

            {/* Desktop Navigation - HARDCODED orange theme */}
            <nav className="hidden lg:flex items-center justify-center flex-1 space-x-10 md:space-x-12">
              {['HOME', 'EXPERIENCE', 'ABOUT', 'CONTACT'].map((link) => (
                <a
                  key={link}
                  href={`/${link.toLowerCase()}`}
                  className="relative text-orange-200/80 hover:text-orange-100 font-medium text-md uppercase tracking-wider transition-all duration-300 group hover:-translate-y-1 hover:scale-105"
                >
                  {link}
                  <span className="pointer-events-none absolute left-1/2 bottom-0 h-0.5 w-full -translate-x-1/2 origin-center bg-gradient-to-r from-orange-400 to-orange-300 rounded-full scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            {/* Right Side - Desktop - HARDCODED orange theme */}
            <div className="hidden lg:flex items-center space-x-6">
              <button className="text-orange-200/80 hover:text-orange-100 text-sm font-mono tracking-widest uppercase transition-all duration-300 hover:scale-105">
                EN/IN
              </button>

              {/* Desktop Models Button */}
              <motion.div className="relative">
                <button
                  className="cursor-pointer group relative px-8 py-3 bg-orange-500/15 backdrop-blur-sm border border-orange-400/25 rounded-2xl shadow-2xl hover:shadow-orange-500/20 hover:bg-orange-500/25 text-orange-100 font-bold text-sm uppercase tracking-widest overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:scale-105 flex items-center space-x-2"
                  onClick={toggleModels}
                >
                  <span>Models</span>
                  <motion.svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ rotate: isModelsOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
              </motion.div>
            </div>

            {/* Mobile menu button - HARDCODED orange theme */}
            <button
              className="lg:hidden z-50 p-2 rounded-xl bg-orange-500/15 backdrop-blur-sm border border-orange-400/25 text-orange-100 hover:bg-orange-500/25 hover:text-orange-50 transition-all duration-300 hover:scale-110 text-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile menu - HARDCODED orange theme */}
          <AnimatePresence>
            {isMenuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                  onClick={() => setIsMenuOpen(false)}
                />
                {/* Mobile menu content stays the same */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-[#1a1a1a]/60 via-[#1a1a1a]/40 to-[#1a1a1a]/60 backdrop-blur-xl flex flex-col pt-28 pb-8 px-6 shadow-2xl"
                >
                  {/* Mobile menu content unchanged - logo + nav + models button */}
                  <div className="flex-shrink-0 group mb-6">
                    <div className="flex items-baseline space-x-2">
                      <div className="font-black text-2xl md:text-2xl tracking-tight bg-gradient-to-r from-orange-400 via-amber-600 to-orange-500 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-all duration-500">
                        Vantor
                      </div>
                      <div className="font-mono text-sm md:text-sm tracking-widest uppercase opacity-80 text-orange-200/80">
                        Motors
                      </div>
                    </div>
                    <div className="w-16 h-0.5 bg-gradient-to-r from-orange-400 to-transparent rounded-full mt-1 opacity-60"></div>
                  </div>
                  
                  <nav className="space-y-4">
                    {["HOME", "EXPERIENCE", "ABOUT", "CONTACT"].map((text, index) => (
                      <motion.a
                        key={text}
                        href={`/${text.toLowerCase()}`}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        transition={{ delay: index * 0.13, duration: 0.6, ease: "easeOut" }}
                        whileHover={{ x: 8, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="block text-orange-100 font-medium text-lg uppercase tracking-widest cursor-pointer hover:text-orange-50"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {text}
                      </motion.a>
                    ))}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ delay: 0.4, duration: 0.3 }}
                      className="pt-6 border-t border-orange-400/10 mt-6"
                    >
                      <motion.button
                        onClick={openMobileModels}
                        whileHover={{ y: -2, scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="block w-full text-left text-orange-200/80 font-bold text-lg uppercase tracking-wider cursor-pointer hover:text-orange-100 hover:underline hover:decoration-orange-400/80"
                      >
                        Models
                      </motion.button>
                    </motion.div>
                  </nav>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* HARDCODED SVG Wave Background - McLaren orange/grey */}
        <div className="absolute left-0 top-0 w-full pointer-events-none">
          <svg className="w-full h-[120px] md:h-[160px] lg:h-[200px] -rotate-180 scale-125 top-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#1a1a1add', stopOpacity: 1 }} />
                <stop offset="25%" style={{ stopColor: '#1a1a1a', stopOpacity: 1 }} />
                <stop offset="75%" style={{ stopColor: '#1a1a1a', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#1a1a1add', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <path fill="url(#waveGradient)" d="M0,64L120,85.3C240,107,480,149,720,165.3C960,181,1200,171,1320,165.3L1440,160L1440,320L0,320Z" />
          </svg>
        </div>
      </motion.header>

      {/* DESKTOP Models Dropdown Panel - HARDCODED orange theme */}
      // DESKTOP Models Dropdown Panel - FIXED SCROLLING
<AnimatePresence>
  {isModelsOpen && (
    <>
      {/* Scroll lock overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[45]"
        onClick={closeModels}
      />
      {/* Desktop models panel - FIXED SCROLL */}
      <motion.div
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed top-15 right-0 z-[45] w-[50vw] bg-gradient-to-b from-[#1a1a1a] via-[#1a1a1add] to-[#1a1a1a] backdrop-blur-sm border-t border-orange-400/25 border-l border-orange-400/10 overflow-hidden"
        style={{ originY: 0 }}
        onMouseMove={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        <motion.div 
          variants={containerVariants} 
          className="h-full overflow-y-auto p-12 pt-20 pr-16 pl-16 scrollbar-thin scrollbar-thumb-orange-500/30 scrollbar-track-transparent hover:scrollbar-thumb-orange-500/50"
          style={{ scrollbarWidth: 'thin', msOverflowStyle: 'auto', WebkitOverflowScrolling: 'touch' }}
          onWheel={(e) => {
            e.stopPropagation();
            return true;
          }}
        >
          {/* Rest of your models content stays exactly the same */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-orange-100 font-black text-4xl uppercase tracking-widest mb-20 opacity-90 border-b border-orange-400/10 pb-12"
          >
            Models
          </motion.div>

          <div className="space-y-0">
            {models.map((model, index) => (
              <motion.div
                key={model.id}
                variants={itemVariants}
                className="py-8 px-0 flex items-center space-x-8 group cursor-pointer hover:text-orange-50 transition-all duration-200 border-b border-orange-400/10 last:border-b-0 hover:border-orange-400/35"
                whileHover={{ backgroundColor: 'rgb(249 115 22 / 0.05)', transition: { duration: 0.2 } }}
              >
                <div className="text-5xl flex-shrink-0 opacity-60 group-hover:opacity-100 transition-all duration-400 ml-2">
                  {model.image}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl lg:text-3xl font-black uppercase tracking-widest text-orange-100 group-hover:text-orange-50">
                    {model.name}
                  </h3>
                  <p className="text-orange-200/80 text-lg lg:text-xl font-mono tracking-wider mt-1">
                    {model.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>


      {/* MOBILE Full-Screen Models Panel - HARDCODED orange theme */}
      <AnimatePresence>
        {isMobileModelsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-md lg:hidden"
              onClick={closeMobileModels}
            />
            {/* Mobile models panel unchanged */}
            <motion.div
              variants={mobilePanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="lg:hidden fixed inset-0 z-[70] bg-gradient-to-b from-[#181818]/98 via-[#0a0a0a]/95 to-black/100 backdrop-blur-xl border-l border-orange-400/25 pt-32 pb-12 px-8"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Mobile models content unchanged */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                onClick={closeMobileModels}
                className="absolute top-8 right-8 z-10 p-3 rounded-2xl bg-orange-500/15 backdrop-blur-sm border border-orange-400/25 hover:bg-orange-500/25 transition-all duration-300 hover:scale-110 text-orange-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <motion.div variants={containerVariants} className="h-full overflow-y-auto px-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-orange-100 font-black text-3xl md:text-4xl uppercase tracking-widest mb-12 opacity-90 border-b border-orange-400/10 pb-8 text-center"
                >
                  Models
                </motion.div>

                <div className="space-y-6 max-w-2xl mx-auto">
                  {models.map((model, index) => (
                    <motion.div
                      key={model.id}
                      variants={mobileItemVariants}
                      className="py-8 px-6 flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8 group cursor-pointer hover:text-orange-100 transition-all duration-300 border-b border-orange-400/10 last:border-b-0 hover:border-orange-400/35 hover:bg-orange-500/5 rounded-2xl"
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
                    >
                      <div className="text-6xl md:text-7xl flex-shrink-0 opacity-60 group-hover:opacity-100 transition-all duration-400">
                        {model.image}
                      </div>
                      <div className="min-w-0 flex-1 text-left">
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-orange-100 group-hover:text-orange-50">
                          {model.name}
                        </h3>
                        <p className="text-orange-200/80 text-lg md:text-xl font-mono tracking-wider mt-2">
                          {model.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
