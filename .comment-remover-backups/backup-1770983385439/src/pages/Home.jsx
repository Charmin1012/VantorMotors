import React, { useState } from 'react';
import { motion } from 'framer-motion';

const models = [
  {
    id: 1,
    name: 'McLaren W1',
    year: '2026',
    image: '/car-images/Artura/2022-mclaren-artura-13.jpg',
    details: '1,258 HP hybrid hypercar. 0-60 in 2.7s. 1,000kg downforce. Formula 1-inspired aerodynamics.',
    topSpeed: '217+ mph',
    price: '$2.1M+',
  },
  {
    id: 2,
    name: 'McLaren Artura Spider',
    year: '2025',
    image: '/car-images/Spider/mclaren-750s-spider-road-power.jpg',
    details: '690 HP hybrid V6 convertible. Retractable hardtop. 0-62 in 3.0s. Pure supercar thrill.',
    topSpeed: '205 mph',
    price: '$273,800',
  },
  {
    id: 3,
    name: 'McLaren W1',
    year: '2025',
    image: '/car-images/SuperCar/mclaren-w1-black-in-spotlight-front-view.jpg',
    details: '626 HP twin-turbo V6 GT. Highest power-to-weight in class. Luxury meets track performance.',
    topSpeed: '203 mph',
    price: '$245,000',
  }
];

const Home = () => {
  const [visibleModels, setVisibleModels] = useState(1);

  const modelSectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const modelCardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { delay: i * 0.1, duration: 0.6 }
    }),
    hover: {
      scale: 1.02,
      y: -10,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black/100 via-[#0a0a0a]/95 to-[#181818] overflow-x-hidden">
      {/* Hero Section */}
      <section className="pb-32 relative overflow-hidden h-screen flex justify-center items-center">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-9xl font-black tracking-widest uppercase font-mono bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            MCLAREN SPECIALIST
          </motion.h1>
          <motion.p
            className="text-orange-100/80 text-xl md:text-2xl max-w-4xl mx-auto mb-12 font-mono tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Authorized McLaren dealer. Exclusive inventory of W1, Artura Spider & GTS. Premium service guaranteed.
          </motion.p>
          <motion.button
            className="cursor-pointer px-16 py-5 bg-gradient-to-r from-emerald-500/20 to-green-500/20 backdrop-blur-sm border border-emerald-400/30 text-emerald-100 font-black tracking-widest uppercase rounded-full text-xl hover:from-emerald-500/30 hover:to-green-500/30 transition-all duration-300 shadow-2xl shadow-emerald-500/20 hover:shadow-emerald-500/40"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(16,185,129,0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            💰 MAKE A DEAL
          </motion.button>
        </div>

        {/* Wave SVG */}
        <svg className="absolute bottom-0 left-0 w-full h-48 md:h-64 fill-[#1a1a1add] opacity-50" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1a1a" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#orange-500" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#181818" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" />
        </svg>
      </section>

      {/* McLaren Models Section - Full Screen Scrollable */}
     <section className="relative py-0 min-h-screen">
  <div className="container mx-auto px-6 pb-32">
    <motion.div
      className="text-center mb-24 pt-24"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl md:text-6xl font-black tracking-widest uppercase font-mono bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent mb-6">
        OUR MCLAREN MODELS
      </h2>
      <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-amber-400 mx-auto rounded-full shadow-lg" />
      <p className="text-orange-100/80 text-xl mt-8 max-w-2xl mx-auto">
        Exclusive McLaren inventory. Each model engineered for perfection.
      </p>
    </motion.div>

    {/* Scrollable Model Cards - 90vh height (smaller than full screen) */}
    <div className="space-y-8">
      {models.map((model, index) => (
        <motion.div
          key={model.id}
          className="group relative"
          variants={modelCardVariants}
          custom={index}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-20%" }}
          whileHover="hover"
        >
          {/* Fixed Container - 90vh height with perfect image cover */}
          <div className="relative h-[90vh] md:h-[85vh] w-full rounded-3xl overflow-hidden border border-orange-400/10 group-hover:border-orange-400/35 transition-all duration-700 bg-gradient-to-br from-orange-500/3 to-amber-400/3 backdrop-blur-sm shadow-2xl group-hover:shadow-orange-500/25">
            
            {/* Model Image - PERFECT FULL COVERAGE */}
            <div 
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                backgroundImage: `url(${model.image})`,
                backgroundSize: 'cover',      // Always fills container
                backgroundPosition: 'center', // Centers the image
                backgroundRepeat: 'no-repeat'
              }}
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent/0" />

            {/* Dealer Logo Overlay (if you want it) */}
            {model.dealerLogo && (
              <div className="absolute top-8 left-8 z-10 max-w-xs opacity-90">
                <img
                  src={model.dealerLogo}
                  alt="McLaren Dealer"
                  className="w-32 h-auto drop-shadow-2xl"
                />
              </div>
            )}

            {/* Model Info Overlay - Responsive positioning */}
            <div className="absolute bottom-8 left-6 right-6 md:bottom-12 md:left-12 md:right-12 z-20 text-left md:text-center">
              <span className="inline-block px-4 py-2 bg-orange-500/25 backdrop-blur-sm border border-orange-400/40 text-orange-100 font-black tracking-widest uppercase text-xs md:text-sm rounded-full mb-4">
                {model.year} • {model.topSpeed}
              </span>
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-orange-100 tracking-widest uppercase mb-4 md:mb-6 leading-tight">
                {model.name}
              </h3>
              <p className="text-orange-200/90 text-base md:text-lg lg:text-xl font-mono mb-6 md:mb-8 max-w-4xl leading-relaxed">
                {model.details}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center justify-center">
                <span className="text-xl md:text-2xl font-black text-orange-100 bg-black/40 px-6 py-3 rounded-full backdrop-blur-sm border border-orange-400/30">
                  Starting at {model.price}
                </span>
                <motion.button
                  className="cursor-pointer px-8 md:px-12 py-4 bg-gradient-to-r from-emerald-500/30 to-green-500/30 backdrop-blur-sm border border-emerald-400/50 text-emerald-100 font-black tracking-widest uppercase rounded-full text-base md:text-lg hover:from-emerald-500/50 hover:to-green-500/50 transition-all duration-300 shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  💰 MAKE A DEAL
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* Call to Action Section */}
      <section className="py-32 bg-gradient-to-b from-[#0a0a0a]/95 to-[#181818]">
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl md:text-6xl font-black tracking-widest uppercase font-mono bg-gradient-to-r from-emerald-400 via-emerald-500 to-green-400 bg-clip-text text-transparent mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            READY TO OWN A MCLAREN?
          </motion.h2>
          <motion.p
            className="text-orange-100/80 text-xl md:text-2xl max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Contact our McLaren specialists today. Financing, trade-ins, and delivery worldwide.
          </motion.p>
          <motion.button
            className="cursor-pointer px-20 py-6 bg-gradient-to-r from-emerald-500/20 to-green-500/20 backdrop-blur-sm border border-emerald-400/30 text-emerald-100 font-black tracking-widest uppercase rounded-full text-2xl hover:from-emerald-500/30 hover:to-green-500/30 transition-all duration-300 shadow-2xl shadow-emerald-500/20 hover:shadow-emerald-500/40"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            📞 SCHEDULE VIEWING
          </motion.button>
        </div>
      </section>

      {/* Mobile Menu */}
      <motion.button className="fixed md:hidden bottom-8 right-8 z-50 p-4 bg-orange-500/20 backdrop-blur-xl border border-orange-400/30 rounded-full shadow-2xl shadow-orange-500/20 hover:shadow-orange-500/40">
        <svg className="w-6 h-6 text-orange-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </motion.button>
    </div>
  );
};

export default Home;
