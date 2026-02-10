// src/components/Header.jsx
import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModelsOpen, setIsModelsOpen] = useState(false);

  const models = [
    { id: 1, name: "V8 Hyper", image: "🚀", desc: "Flagship supercar" },
    { id: 2, name: "X1 Roadster", image: "⚡", desc: "Electric beast" },
    { id: 3, name: "S7 Sedan", image: "🏎️", desc: "Luxury performance" },
    { id: 4, name: "T5 Truck", image: "🚚", desc: "Cyber utility" },
    { id: 5, name: "R3 Coupe", image: "🔥", desc: "Mid-engine monster" },
    { id: 6, name: "E4 EV", image: "🌩️", desc: "Sustainable speed" },
  ];

  const openModels = useCallback(() => setIsModelsOpen(true), []);
  const closeModels = useCallback(() => setIsModelsOpen(false), []);
  const toggleModels = useCallback(() => setIsModelsOpen(prev => !prev), []);
  // Panel grows DOWN from SVG wave (lower z-index, positioned behind)
  const panelVariants = {
    hidden: {
      height: 0,
      opacity: 0,
      y: 0
    },
    visible: {
      height: "100vh",
      opacity: 1,
      y: 0,
      transition: {
        height: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
        opacity: { duration: 0.3 }
      }
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  // Models slide in right-to-left AFTER panel appears
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.4 // Wait for panel to finish first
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

  return (
    <>
      <div className="w-screen relative z-0">
        {/* SVG Wave - now z-10 so panel appears BEHIND it */}



        <header className="fixed top-0 left-0 w-full z-50 h-32 lg:h-36">

          {/* Header content - unchanged */}
          <div className="w-full mx-auto px-6 lg:px-8 h-full relative z-10">
            <div className="flex items-center justify-between h-full gap-7">
              {/* Logo */}
              <div className="flex-shrink-0 group">
                <div className="flex items-baseline space-x-2">
                  <div className="text-cyan-400 font-black text-xl md:text-2xl tracking-tight bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent drop-shadow-lg group-hover:scale-105 transition-all duration-500">
                    Vantor
                  </div>
                  <div className="text-cyan-300/70 font-mono text-xl md:text-sm tracking-widest uppercase opacity-80">
                    Motors
                  </div>
                </div>
                <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent rounded-full mt-1 opacity-60"></div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center justify-center flex-1 space-x-10 md:space-x-12">
                {['HOME', 'EXPERIENCE', 'ABOUT', 'CONTACT'].map((link) => (
                  <a key={link} href={`/${link.toLowerCase()}`} className="relative text-cyan-200/80 font-medium text-md uppercase tracking-wider transition-all duration-300 group hover:text-cyan-300 hover:-translate-y-1 hover:scale-105">
                    {link}
                    <span className="pointer-events-none absolute left-1/2 bottom-0 h-0.5 w-full -translate-x-1/2 origin-center bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                ))}
              </nav>

              {/* Right Side */}
              <div className="hidden lg:flex items-center space-x-6">
                <button className="text-cyan-300/60 hover:text-cyan-200 text-sm font-mono tracking-widest uppercase transition-all duration-300 hover:scale-105">
                  EN/IN
                </button>

                {/* Models Button WITH ARROW STATE */}
                <motion.div className="relative">
                  <button
                    className="cursor-pointer group relative px-8 py-3 bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-2xl shadow-2xl hover:shadow-cyan-500/25 hover:bg-cyan-500/30 text-cyan-100 font-bold text-sm uppercase tracking-widest overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:scale-105 flex items-center space-x-2"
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

                  {/* DROPDOWN PANEL - BEHIND SVG */}

                </motion.div>
              </div>

              {/* Mobile menu button - unchanged */}
              <button
                className="lg:hidden z-50 p-2 rounded-xl bg-cyan-500/10 backdrop-blur-sm border border-cyan-400/20 text-cyan-200 hover:bg-cyan-500/20 hover:text-cyan-100 transition-all duration-300 hover:scale-110 text-xl"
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

            {/* Mobile menu - unchanged */}
            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm mt-16"
                    onClick={() => setIsMenuOpen(false)}
                  />
                  <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 backdrop-blur-xl flex flex-col pt-28 pb-8 px-6 shadow-2xl"
                  >
                    <nav className="space-y-4">
                      {["HOME", "EXPERIENCE", "ABOUT", "CONTACT"].map((text, index) => (
                        <motion.a
                          key={text}
                          href={`/${text.toLowerCase()}`}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          transition={{ delay: index * 0.13, duration: 0.6, ease: "easeOut" }}
                          whileHover={{ x: 8, scale: 1.02, color: "#60A5FA" }}
                          whileTap={{ scale: 0.98 }}
                          className="block text-cyan-200 font-medium text-lg uppercase tracking-widest cursor-pointer hover:text-cyan-100"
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
                        className="pt-6 border-t border-cyan-500/30 mt-6"
                      >
                        <motion.a
                          href="/models"
                          whileHover={{ y: -2, scale: 1.05, color: "#06B6D4" }}
                          whileTap={{ scale: 0.97 }}
                          className="block text-cyan-300 font-bold text-lg uppercase tracking-wider cursor-pointer hover:text-cyan-50 hover:underline hover:decoration-cyan-400/80"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Models
                        </motion.a>
                      </motion.div>
                    </nav>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          <div className="absolute left-0 top-0 w-full pointer-events-none">
            <svg
              className="w-full h-[120px] md:h-[160px] lg:h-[200px]
                 -rotate-180 scale-125 top-1"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                fill="#181818"
                d="M0,64L120,85.3C240,107,480,149,720,165.3C960,181,1200,171,1320,165.3L1440,160L1440,320L0,320Z"
              />
            </svg>
          </div>
        </header>






        <motion.div className="sticky top-10">
          <AnimatePresence>
            {isModelsOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[5] bg-black/60 backdrop-blur-md"
                  onClick={closeModels}
                />

                {/* Panel emerges FROM BEHIND SVG */}
                <motion.div
                  variants={panelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="fixed top-15 right-0 z-[8] w-[50vw] bg-gradient-to-b from-[#181818]/98 via-[#0a0a0a]/95 to-black/100 backdrop-blur-sm border-t border-cyan-400/20 border-l border-cyan-400/10"
                  style={{
                    originY: 0,
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                  }}
                >
                  {/* Content container with staggered children */}
                  <motion.div
                    variants={containerVariants}
                    className="h-full overflow-y-auto p-12 pt-20 pr-16 pl-16"
                    style={{
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                      WebkitOverflowScrolling: 'touch'
                    }}
                  >
                    {/* Title */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="text-cyan-100 font-black text-4xl uppercase tracking-widest mb-20 opacity-90 border-b border-cyan-400/30 pb-12"
                    >
                      Models
                    </motion.div>

                    {/* Model Items - Staggered right-to-left */}
                    <div className="space-y-0">
                      {models.map((model, index) => (
                        <motion.div
                          key={model.id}
                          variants={itemVariants}
                          className="py-8 px-0 flex items-center space-x-8 group cursor-pointer hover:text-cyan-100 transition-all duration-200 border-b border-cyan-400/15 last:border-b-0 hover:border-cyan-400/40"
                          whileHover={{
                            backgroundColor: "rgba(6, 182, 212, 0.08)",
                            transition: { duration: 0.2 }
                          }}
                        >
                          <div className="text-5xl flex-shrink-0 opacity-60 group-hover:opacity-100 transition-all duration-400 ml-2">
                            {model.image}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-2xl lg:text-3xl font-black uppercase tracking-widest text-cyan-200 group-hover:text-cyan-100">
                              {model.name}
                            </h3>
                            <p className="text-cyan-300/70 text-lg lg:text-xl font-mono tracking-wider mt-1">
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
        </motion.div>
      </div>
    </>
  );
};

export default Header;
