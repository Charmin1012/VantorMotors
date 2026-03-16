import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const models = [
  {
    id: 1,
    name: 'McLaren Artura',
    link: '/model/artura',
    year: '2026',
    tag: 'HYBRID SUPERCAR',
    image: '/car-images/Artura/2022-mclaren-artura-13.jpg',
    desc: 'The Artura is the first McLaren to use a high-efficiency twin-turbocharged V6 with a compact electric motor — a new generation of supercar.',
    specs: [
      { label: 'Power', value: '671', unit: 'hp' },
      { label: '0–62 mph', value: '3.0', unit: 'sec' },
      { label: 'Top Speed', value: '205', unit: 'mph' },
    ],
    price: '$273,800',
  },
  {
    id: 2,
    name: 'McLaren 750S Spider',
    link: '/model/spider',
    year: '2025',
    tag: 'OPEN-AIR SUPERCAR',
    image: '/car-images/Spider/mclaren-750s-spider-road-power.jpg',
    desc: 'Retractable hardtop. Unfiltered exhaust note. The Spider delivers every sensation of the 750S with the sky wide open above you.',
    specs: [
      { label: 'Power', value: '740', unit: 'hp' },
      { label: '0–62 mph', value: '2.8', unit: 'sec' },
      { label: 'Top Speed', value: '212', unit: 'mph' },
    ],
    price: '$319,500',
  },
  {
    id: 3,
    name: 'McLaren W1',
    link: '/model/w1',
    year: '2025',
    tag: 'ULTIMATE SERIES',
    image: '/car-images/SuperCar/mclaren-w1-black-in-spotlight-front-view.jpg',
    desc: 'The W1 is the most advanced road car McLaren has ever created. Active aerodynamics drawn directly from Formula 1. 1,275 horsepower. 399 units only.',
    specs: [
      { label: 'Power', value: '1,275', unit: 'hp' },
      { label: '0–62 mph', value: '2.7', unit: 'sec' },
      { label: 'Top Speed', value: '217', unit: 'mph' },
    ],
    price: '$2,100,000',
  },
];

// ── HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative h-screen min-h-[680px] flex flex-col justify-end pb-20 px-[6vw] overflow-hidden bg-[#0d0d0d]">
      {/* Background grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
      {/* Glow orb */}
      <div className="absolute top-[20%] right-[15%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,transparent_65%)] pointer-events-none" />
      {/* Large BG number */}
      <span className="absolute right-[-3vw] top-1/2 -translate-y-1/2 font-black text-[clamp(160px,24vw,360px)] leading-none text-orange-500/[0.04] select-none pointer-events-none tracking-tight">
        2026
      </span>

      {/* Top label */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="absolute top-[12%] left-[6vw] text-orange-500 text-[11px] font-semibold tracking-[0.35em] uppercase"
      >
        Vantor Motors — Authorized Dealer
      </motion.p>

      {/* Hero heading */}
      <div className="relative z-10 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-orange-100/50 text-[clamp(13px,1.5vw,18px)] font-light tracking-[0.12em] uppercase mb-3"
        >
          Exclusive Inventory
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white font-black text-[clamp(56px,9vw,140px)] leading-[0.88] tracking-tight uppercase mb-8"
        >
          BUILT FOR<br />
          <span className="text-orange-500">THE</span> APEX
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-orange-100/50 text-[clamp(14px,1.3vw,18px)] leading-[1.8] max-w-xl mb-10"
        >
          Authorized McLaren dealer. Premium inventory of the world's most desirable
          supercars. Delivery, financing, and bespoke configuration worldwide.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex items-center gap-4 flex-wrap"
        >
          <button
            onClick={() => navigate('/model/artura')}
            className="bg-orange-500 hover:bg-orange-400 text-black font-bold text-[12px] tracking-[0.2em] uppercase px-10 py-4 transition-all duration-200 hover:-translate-y-px cursor-pointer border-none"
          >
            EXPLORE MODELS
          </button>
          <button className="border border-orange-100/20 hover:border-orange-500 text-orange-100/55 hover:text-orange-400 font-semibold text-[12px] tracking-[0.15em] uppercase px-10 py-4 transition-all duration-200 bg-transparent cursor-pointer hover:-translate-y-px">
            MAKE AN ENQUIRY
          </button>
        </motion.div>
      </div>

      {/* Bottom stat bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 border-t border-orange-500/10 bg-[#0d0d0d]/80 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-[6vw] flex items-center divide-x divide-orange-500/10">
          {[
            { value: '3', label: 'Exclusive Models' },
            { value: '217+', label: 'Top Speed (mph)' },
            { value: '1,275', label: 'Max Horsepower' },
            { value: '399', label: 'Units — W1 Global Allocation' },
          ].map((s) => (
            <div key={s.label} className="flex-1 py-5 px-6 first:pl-0">
              <div className="text-white font-black text-[22px] leading-none mb-1">{s.value}</div>
              <div className="text-orange-100/30 text-[10px] tracking-[0.2em] uppercase font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ── MODEL CARD ─────────────────────────────────────────────────────────────
function ModelCard({ model, index }) {
  const navigate = useNavigate();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[560px] border border-orange-500/8 hover:border-orange-500/20 transition-colors duration-500 group`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden bg-[#111] aspect-[16/10] lg:aspect-auto ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <motion.div style={{ y }} className="absolute inset-[-10%] w-[120%] h-[120%]">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${model.image})` }}
          />
        </motion.div>
        {/* Overlay */}
        <div className={`absolute inset-0 ${isEven ? 'bg-gradient-to-r from-transparent to-[#0d0d0d]/60' : 'bg-gradient-to-l from-transparent to-[#0d0d0d]/60'}`} />
        {/* Tag badge */}
        <div className="absolute top-6 left-6 bg-orange-500 text-black text-[10px] font-black tracking-[0.2em] uppercase px-4 py-1.5">
          {model.tag}
        </div>
        {/* Year */}
        <div className="absolute bottom-6 right-6 text-orange-500/30 font-black text-[64px] leading-none select-none">
          {model.year}
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col justify-center px-10 lg:px-16 py-14 bg-[#0d0d0d] ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase font-semibold mb-4">
          {String(index + 1).padStart(2, '0')} — {model.tag}
        </p>
        <h2 className="text-white font-black text-[clamp(32px,3.5vw,54px)] leading-[0.92] uppercase tracking-wide mb-6">
          {model.name}
        </h2>
        <p className="text-orange-100/50 text-[15px] leading-[1.8] mb-10 max-w-[440px]">
          {model.desc}
        </p>

        {/* Specs */}
        <div className="flex gap-0 mb-10 border border-orange-500/10">
          {model.specs.map((spec, i) => (
            <div key={spec.label} className={`flex-1 px-5 py-4 ${i !== model.specs.length - 1 ? 'border-r border-orange-500/10' : ''}`}>
              <div className="text-white font-black text-[26px] leading-none mb-1">
                {spec.value}
                <span className="text-orange-500 text-[13px] ml-1 font-bold">{spec.unit}</span>
              </div>
              <div className="text-orange-100/30 text-[10px] tracking-[0.15em] uppercase font-semibold">{spec.label}</div>
            </div>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center gap-6 flex-wrap">
          <div>
            <p className="text-orange-100/25 text-[10px] tracking-[0.2em] uppercase font-semibold mb-1">Starting from</p>
            <p className="text-white font-black text-[22px] leading-none">{model.price}</p>
          </div>
          <button
            onClick={() => navigate(model.link)}
            className="bg-orange-500 hover:bg-orange-400 text-black font-black text-[11px] tracking-[0.2em] uppercase px-8 py-3.5 transition-all duration-200 hover:-translate-y-px cursor-pointer border-none"
          >
            DISCOVER MORE
          </button>
          <button className="text-orange-100/40 hover:text-orange-400 font-semibold text-[11px] tracking-[0.15em] uppercase transition-colors duration-200 bg-transparent border-none cursor-pointer underline-offset-4 hover:underline">
            CONFIGURE
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── MARQUEE ────────────────────────────────────────────────────────────────
function Marquee() {
  const items = ['ARTURA', 'W1', '750S SPIDER', 'VANTOR MOTORS', 'AUTHORIZED DEALER', 'ARTURA', 'W1', '750S SPIDER', 'VANTOR MOTORS', 'AUTHORIZED DEALER'];
  return (
    <div className="overflow-hidden border-y border-orange-500/10 py-4 bg-[#0a0a0a]">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap w-max"
      >
        {items.map((item, i) => (
          <span key={i} className="text-[11px] font-black tracking-[0.35em] uppercase text-orange-500/25 flex items-center gap-12">
            {item}
            <span className="w-1 h-1 rounded-full bg-orange-500/25 inline-block" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ── CTA SECTION ────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="relative py-32 px-[6vw] overflow-hidden bg-[#0a0a0a] border-t border-orange-500/8">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_bottom,rgba(249,115,22,0.07)_0%,transparent_70%)]" />
      </div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-orange-500 text-[11px] tracking-[0.35em] uppercase font-semibold mb-6"
        >
          Private Sales & Bespoke Configuration
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white font-black text-[clamp(44px,7vw,96px)] leading-[0.9] uppercase tracking-tight mb-8"
        >
          READY TO<br />
          <span className="text-orange-500">OWN ONE?</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-orange-100/45 text-[16px] leading-[1.8] max-w-2xl mx-auto mb-12"
        >
          Our specialists work with you from first contact to delivery. Finance options,
          worldwide shipping, and factory-direct configuration through our McLaren partner network.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <button className="bg-orange-500 hover:bg-orange-400 text-black font-black text-[12px] tracking-[0.2em] uppercase px-12 py-4 transition-all duration-200 hover:-translate-y-px cursor-pointer border-none">
            SCHEDULE A VIEWING
          </button>
          <button className="border border-orange-100/20 hover:border-orange-500 text-orange-100/55 hover:text-orange-400 font-semibold text-[12px] tracking-[0.15em] uppercase px-12 py-4 transition-all duration-200 bg-transparent cursor-pointer">
            DOWNLOAD BROCHURE
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ── PAGE ───────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="bg-[#0d0d0d] text-[#e8e0d4] min-h-screen">
      <Hero />
      <Marquee />

      {/* Models heading */}
      <div className="max-w-7xl mx-auto px-[6vw] pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between gap-8 flex-wrap border-b border-orange-500/10 pb-10"
        >
          <div>
            <p className="text-orange-500 text-[11px] tracking-[0.35em] uppercase font-semibold mb-4">Current Inventory</p>
            <h2 className="text-white font-black text-[clamp(40px,5vw,72px)] leading-[0.92] uppercase tracking-tight">
              OUR MODELS
            </h2>
          </div>
          <p className="text-orange-100/35 text-[14px] leading-[1.7] max-w-sm">
            Three distinct machines. One philosophy — performance without compromise.
            Each available now through Vantor Motors.
          </p>
        </motion.div>
      </div>

      {/* Model Cards */}
      <div className="max-w-7xl mx-auto px-[6vw] pb-4 flex flex-col gap-px">
        {models.map((model, i) => (
          <ModelCard key={model.id} model={model} index={i} />
        ))}
      </div>

      <CTASection />
    </div>
  );
}