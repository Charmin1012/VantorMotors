import { useState, useEffect, useRef } from "react";

const sections = [
  { id: "overview", label: "OVERVIEW" },
  { id: "design", label: "DESIGN" },
  { id: "performance", label: "PERFORMANCE" },
  { id: "interior", label: "INTERIOR" },
];

// ── STICKY SECTION NAV ──────────────────────────────────────────────────────
function SectionNav({ activeSection, scrollTo }) {
  const [isSticky, setIsSticky] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const sentinelRef = useRef(null);
  const navLinksRef = useRef(null);
  const buttonRefs = useRef({});

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Measure active button and slide the indicator to it
  useEffect(() => {
    const activeBtn = buttonRefs.current[activeSection];
    const navLinks = navLinksRef.current;
    if (!activeBtn || !navLinks) return;
    const navRect = navLinks.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    setIndicatorStyle({
      left: btnRect.left - navRect.left,
      width: btnRect.width,
    });
  }, [activeSection]);

  return (
    <>
      <div ref={sentinelRef} className="h-px w-full pointer-events-none" />

      <div
        className={`w-full z-40 bg-[#121212]/95 backdrop-blur-md border-t border-orange-500/20 border-b border-orange-500/10 transition-shadow duration-300 ${
          isSticky ? "sticky top-0 shadow-[0_4px_40px_rgba(0,0,0,0.8)]" : "relative"
        }`}
      >
        {/* Mobile: scrollable nav links row + hidden CTA */}
        <div className="flex flex-col sm:hidden overflow-hidden">
          {/* Scrollable section links */}
          <div
            ref={navLinksRef}
            className="relative flex items-center overflow-x-auto scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Sliding orange block */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-[34px] bg-orange-500 pointer-events-none"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                transition: "left 0.35s cubic-bezier(0.25,0.46,0.45,0.94), width 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
              }}
            />
            {sections.map((s) => (
              <button
                key={s.id}
                ref={(el) => (buttonRefs.current[s.id] = el)}
                onClick={() => scrollTo(s.id)}
                className={`relative z-10 px-4 py-[16px] text-[10px] font-bold tracking-[0.15em] uppercase transition-colors duration-200 whitespace-nowrap bg-transparent border-none cursor-pointer flex-shrink-0 ${
                  activeSection === s.id ? "text-black" : "text-orange-100/40 hover:text-orange-100/70"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Mobile CTA row */}
          <div className="flex border-t border-orange-500/10">
            <button className="flex-1 bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-black text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-[10px] transition-all duration-200 border-none cursor-pointer">
              START ENQUIRY
            </button>
          </div>
        </div>

        {/* Desktop: single row layout */}
        <div className="hidden sm:flex max-w-7xl mx-auto px-6 items-center justify-between gap-6 min-h-[60px]">
          {/* Section links with sliding orange indicator */}
          <div ref={navLinksRef} className="relative flex items-center">
            {/* Sliding orange block */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-[34px] bg-orange-500 pointer-events-none"
              style={{
                left: indicatorStyle.left,
                width: indicatorStyle.width,
                transition: "left 0.35s cubic-bezier(0.25,0.46,0.45,0.94), width 0.35s cubic-bezier(0.25,0.46,0.45,0.94)",
              }}
            />
            {sections.map((s) => (
              <button
                key={s.id}
                ref={(el) => {
                  // Only assign refs once — the mobile refs above already set them;
                  // on desktop we need to overwrite with the desktop buttons.
                  buttonRefs.current[s.id] = el;
                }}
                onClick={() => scrollTo(s.id)}
                className={`relative z-10 px-5 py-[18px] text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap bg-transparent border-none cursor-pointer ${
                  activeSection === s.id ? "text-black" : "text-orange-100/40 hover:text-orange-100/70"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-black text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-[9px] transition-all duration-200 hover:-translate-y-px border-none cursor-pointer">
              START ENQUIRY
            </button>
            <button className="border border-orange-100/20 hover:border-orange-500 text-orange-100/60 hover:text-orange-500 text-[11px] font-semibold tracking-[0.12em] uppercase px-5 py-[9px] transition-all duration-200 hover:-translate-y-px hidden lg:block bg-transparent cursor-pointer">
              DISCOVER ARTURA SPIDER
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── OVERVIEW ────────────────────────────────────────────────────────────────
function OverviewSection() {
  return (
    <section id="overview" className="max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-36">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text */}
        <div>
          <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase mb-5 font-semibold">
            01 — OVERVIEW
          </p>
          <h2 className="text-white font-black uppercase leading-[0.93] tracking-wide mb-8 text-[clamp(48px,6vw,88px)]">
            CHAMPIONSHIP<br />EDITION
          </h2>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-5 max-w-[520px]">
            The 2025 season belonged to Vantor Racing. Twelve wins from the first fifteen
            rounds, a championship secured with four races to spare. The Artura MCL39
            Championship Edition is the permanent record of something extraordinary—
            a car that carries the weight of victory in every line.
          </p>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-14 max-w-[520px]">
            Limited to 39 units worldwide, each numbered, each signed, each a piece of
            motorsport history rendered in hand-applied livery and carbon fibre detail
            that no production line could replicate.
          </p>

          {/* Stats */}
          <div className="flex gap-10 pt-10 border-t border-orange-500/15">
            {[
              { num: "39", label: "Units Worldwide" },
              { num: "12", label: "Race Victories" },
              { num: "1st", label: "Constructors Title" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-orange-500 text-[52px] leading-none font-black">{s.num}</span>
                <span className="text-orange-100/35 text-[11px] tracking-[0.2em] uppercase font-semibold">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Car Visual */}
        <div className="relative bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.1)_0%,transparent_70%)] aspect-[4/3] flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 600 300" className="w-[95%] h-[95%]">
            <defs>
              <linearGradient id="carGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0.8" />
              </linearGradient>
              <filter id="cglow">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d="M80,200 L100,160 L160,130 L220,110 L320,105 L400,108 L460,120 L510,145 L530,165 L530,200 Z" fill="url(#carGrad)" filter="url(#cglow)" />
            <path d="M180,130 L220,95 L320,85 L400,90 L440,120 L400,108 L320,105 L220,110 Z" fill="#1a1a1a" opacity="0.9" />
            <path d="M220,95 L270,80 L340,80 L400,90 L360,108 L300,105 Z" fill="#0f172a" opacity="0.7" />
            <circle cx="160" cy="200" r="35" fill="#0f0f0f" stroke="#f97316" strokeWidth="3" />
            <circle cx="160" cy="200" r="20" fill="#1a1a1a" />
            <circle cx="160" cy="200" r="8" fill="#f97316" opacity="0.8" />
            <circle cx="430" cy="200" r="35" fill="#0f0f0f" stroke="#f97316" strokeWidth="3" />
            <circle cx="430" cy="200" r="20" fill="#1a1a1a" />
            <circle cx="430" cy="200" r="8" fill="#f97316" opacity="0.8" />
            <ellipse cx="300" cy="240" rx="230" ry="18" fill="#f97316" opacity="0.08" />
          </svg>
          <div className="absolute bottom-5 right-5 text-right">
            <span className="block text-orange-500 text-3xl font-black tracking-widest">MCL39</span>
            <span className="text-orange-100/35 text-[10px] tracking-[0.25em] uppercase font-semibold">Championship Edition</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── DESIGN ──────────────────────────────────────────────────────────────────
function DesignSection() {
  return (
    <section id="design" className="border-t border-orange-500/[0.08] max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-36">
      <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase mb-5 font-semibold">02 — DESIGN</p>
      <h2 className="text-white font-black uppercase leading-[0.92] tracking-wide mb-16 text-[clamp(56px,7vw,108px)]">
        CHAMPIONSHIP-INSPIRED<br />DESIGN
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20 items-start">
        <div>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-5 max-w-[520px]">
            The MCL39 Championship Edition livery is a study in motion. Hand-painted bonnet
            and doors, creating a visual surge that mirrors the team's track performance.
            The colour palette is a striking evolution of our racing identity: iconic Myan
            Orange plays against technical Onyx Black, grounded by Gloss Black wheels.
          </p>
          <p className="text-orange-100/55 text-base leading-[1.8] max-w-[520px]">
            Every surface has been considered. The carbon fibre weave beneath the clear coat
            catches light the way carbon does on track—raw, purposeful, alive. The stripes
            that arc across the bonnet are not decorative. They map the airflow that won
            championships.
          </p>
        </div>

        {/* Livery card */}
        <div className="border border-orange-500/12 bg-[#111] overflow-hidden">
          <div className="aspect-[4/3] overflow-hidden">
            <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
              <rect width="400" height="300" fill="#0f0f0f" />
              <path d="M0,80 L400,40 L400,80 L0,130 Z" fill="#f97316" opacity="0.6" />
              <path d="M0,140 L400,105 L400,120 L0,155 Z" fill="#f97316" opacity="0.25" />
              <path d="M0,180 L300,150 L300,165 L0,198 Z" fill="#f97316" opacity="0.15" />
              <path d="M0,0 L250,0 L180,300 L0,300 Z" fill="#f97316" opacity="0.06" />
              <text x="200" y="270" textAnchor="middle" fill="#f97316" opacity="0.09" fontSize="80" fontWeight="900">39</text>
            </svg>
          </div>
          <p className="px-5 py-4 text-[11px] tracking-[0.2em] text-orange-100/30 uppercase font-semibold border-t border-orange-500/8">
            Hand-applied MCL39 livery — each unit unique
          </p>
        </div>
      </div>

      {/* Feature grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-orange-500/[0.08]">
        {[
          { num: "01", title: "MYAN ORANGE LIVERY", desc: "Exact spectrophotometer-matched to the race car. Applied by hand over three days per vehicle." },
          { num: "02", title: "ONYX BLACK CONTRAST", desc: "Satin Onyx Black roof and mirror caps create visual tension that echoes the race car's aerodynamic surfaces." },
          { num: "03", title: "GLOSS BLACK WHEELS", desc: "10-spoke forged alloy wheels in Gloss Black, identical specification to the race variant." },
          { num: "04", title: "CARBON FIBRE DETAIL", desc: "Exposed carbon fibre diffuser, front splitter, and side sills—each piece unique in its weave pattern." },
        ].map((f, i) => (
          <div
            key={f.num}
            className={`flex gap-6 py-9 border-b border-orange-500/[0.08] last:border-b-0
              ${i % 2 === 0 ? "sm:pr-10 sm:border-r border-orange-500/[0.08]" : "sm:pl-10"}
            `}
          >
            <span className="text-orange-500/20 text-[36px] font-black leading-none flex-shrink-0">{f.num}</span>
            <div>
              <h4 className="text-white text-[13px] font-bold tracking-[0.15em] uppercase mb-2.5">{f.title}</h4>
              <p className="text-orange-100/45 text-sm leading-[1.7]">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── PERFORMANCE ─────────────────────────────────────────────────────────────

function CountUp({ target, decimals = 0, duration = 1800 }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const numeric = parseFloat(target.toString().replace(/,/g, ""));

          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * numeric;

            if (decimals > 0) {
              setDisplay(current.toFixed(decimals));
            } else {
              setDisplay(Math.floor(current).toLocaleString("en-US"));
            }

            if (progress < 1) requestAnimationFrame(tick);
            else {
              setDisplay(
                decimals > 0
                  ? numeric.toFixed(decimals)
                  : numeric.toLocaleString("en-US")
              );
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals, duration]);

  return <span ref={ref}>{display}</span>;
}

function PerformanceSection() {
  return (
    <section id="performance" className="border-t border-orange-500/[0.08] bg-orange-500/[0.02] max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-36">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
        <div>
          <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase mb-5 font-semibold">03 — PERFORMANCE</p>
          <h2 className="text-white font-black uppercase leading-[0.93] tracking-wide mb-8 text-[clamp(48px,6vw,88px)]">
            THE NUMBERS<br />THAT WON
          </h2>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-5 max-w-[520px]">
            Behind the livery is the same twin-turbocharged V6 hybrid powerplant that defines
            the Artura. In Championship Edition specification, the software calibration reflects
            lessons learned across a championship season—throttle maps refined by data,
            suspension geometry shaped by track feedback.
          </p>
          <p className="text-orange-100/55 text-base leading-[1.8] max-w-[520px]">
            This is not a commemorative car with a sticker pack. This is a car that drives
            the way the season felt.
          </p>
        </div>

        {/* Spec grid */}
        <div className="grid grid-cols-2 gap-px bg-orange-500/10 border border-orange-500/10">
          {[
            { value: 700,   decimals: 0, unit: "ps",  label: "System Power" },
            { value: 3.0,   decimals: 1, unit: "sec", label: "0–100 km/h" },
            { value: 330,   decimals: 0, unit: "km/h",label: "Top Speed" },
            { value: 1395,  decimals: 0, unit: "kg",  label: "Dry Weight" },
            { value: 585,   decimals: 0, unit: "Nm",  label: "Peak Torque" },
            { value: 6,     decimals: 0, unit: "spd", label: "SSG Gearbox" },
          ].map((spec) => (
            <div key={spec.label} className="bg-[#111] px-7 py-8 hover:bg-orange-500/5 transition-colors duration-200">
              <div className="text-white font-black leading-none mb-2 text-[44px]">
                <CountUp target={spec.value} decimals={spec.decimals} duration={1600} />
                <span className="text-orange-500 text-[20px] ml-1">{spec.unit}</span>
              </div>
              <div className="text-orange-100/35 text-[11px] tracking-[0.2em] uppercase font-semibold">{spec.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison bars */}
      <div className="pt-14 border-t border-orange-500/[0.08]">
        <p className="text-orange-100/25 text-[11px] tracking-[0.25em] uppercase font-semibold mb-9">
          CHAMPIONSHIP EDITION VS STANDARD ARTURA
        </p>
        <div className="space-y-7">
          {[
            { label: "Power Output", standard: 91, edition: 97 },
            { label: "Downforce", standard: 60, edition: 78 },
            { label: "Throttle Response", standard: 72, edition: 91 },
            { label: "Brake Sensitivity", standard: 65, edition: 85 },
          ].map((bar) => (
            <div key={bar.label}>
              <span className="block text-orange-100/55 text-[13px] font-semibold tracking-[0.1em] uppercase mb-2.5">{bar.label}</span>
              <div className="h-[6px] bg-white/5 relative mb-2">
                <div className="absolute left-0 top-0 h-full bg-white/15" style={{ width: `${bar.standard}%` }} />
                <div
                  className="absolute left-0 h-[10px] -top-[2px] bg-gradient-to-r from-orange-500 to-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.5)]"
                  style={{ width: `${bar.edition}%` }}
                />
              </div>
              <div className="flex gap-5 text-[11px] text-orange-100/25 tracking-[0.08em]">
                <span>
                  <span className="inline-block w-2 h-2 rounded-full bg-white/15 mr-1.5 align-middle" />
                  Standard
                </span>
                <span>
                  <span className="inline-block w-2 h-2 rounded-full bg-orange-500 mr-1.5 align-middle" />
                  Championship Ed.
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── INTERIOR ────────────────────────────────────────────────────────────────
function InteriorSection() {
  return (
    <section id="interior" className="border-t border-orange-500/[0.08] max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-36">
      <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase mb-5 font-semibold">04 — INTERIOR</p>
      <h2 className="text-white font-black uppercase leading-[0.92] tracking-wide mb-16 text-[clamp(56px,7vw,108px)]">
        AUTHENTIC DRIVER<br />SIGNATURES &amp;<br />INTERIOR DETAILS
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
        {/* Text + highlights */}
        <div>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-5 max-w-[520px]">
            This commission goes beyond the visual. It creates a tangible link to the team.
            The carbon fibre monocoque sills feature the genuine signatures of both
            championship-winning drivers—applied at the factory before the carbon is sealed
            beneath a protective lacquer.
          </p>
          <p className="text-orange-100/55 text-base leading-[1.8] mb-10 max-w-[520px]">
            Inside, the celebration continues: '10th' Orange embroidery on the headrests
            honours the latest title, while a bespoke numbered plaque permanently lists
            the season's race victories.
          </p>
          <div className="flex flex-col gap-3">
            {[
              "Driver signature sills sealed in carbon lacquer",
              "Numbered championship plaque (1–39)",
              "Race-orange contrast stitching throughout",
              "Alcantara steering wheel with shift lights",
              "10th title headrest embroidery",
              "Bespoke door card carbon weave pattern",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3.5 text-orange-100/55 text-sm">
                <span className="w-1 h-1 rounded-full bg-orange-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Interior cards */}
        <div className="flex flex-col gap-5">
          {[
            {
              title: "SIGNATURE SILLS",
              sub: "Hand-applied, lacquer-sealed",
              art: (
                <svg viewBox="0 0 200 120" width="100%" height="100%">
                  <rect width="200" height="120" fill="rgba(249,115,22,0.05)" />
                  <line x1="20" y1="60" x2="180" y2="60" stroke="#f97316" strokeWidth="1.5" opacity="0.3" />
                  <path d="M30,60 Q60,42 90,60 Q120,78 150,60 Q165,50 180,58" stroke="#f97316" strokeWidth="2" fill="none" opacity="0.8" />
                  <path d="M30,74 Q55,60 85,74" stroke="#f97316" strokeWidth="1.5" fill="none" opacity="0.5" />
                </svg>
              ),
            },
            {
              title: "NUMBERED PLAQUE",
              sub: "One of 39, your number",
              art: (
                <svg viewBox="0 0 200 120" width="100%" height="100%">
                  <rect width="200" height="120" fill="rgba(249,115,22,0.05)" />
                  <rect x="40" y="15" width="120" height="90" rx="3" stroke="#f97316" strokeWidth="1.5" fill="none" opacity="0.3" />
                  <text x="100" y="63" textAnchor="middle" fill="#f97316" fontSize="28" fontWeight="900" opacity="0.9">17</text>
                  <text x="100" y="82" textAnchor="middle" fill="#f97316" fontSize="9" opacity="0.5" letterSpacing="3">OF 39</text>
                </svg>
              ),
            },
            {
              title: "ALCANTARA CABIN",
              sub: "Orange contrast stitching",
              art: (
                <svg viewBox="0 0 200 120" width="100%" height="100%">
                  <rect width="200" height="120" fill="rgba(249,115,22,0.05)" />
                  {Array.from({ length: 6 }).map((_, row) =>
                    Array.from({ length: 11 }).map((_, col) => (
                      <rect key={`${row}-${col}`} x={10 + col * 16} y={10 + row * 17} width="13" height="14" rx="1" fill="none" stroke="#f97316" strokeWidth="0.4" opacity="0.2" />
                    ))
                  )}
                  <path d="M70,60 L130,60" stroke="#f97316" strokeWidth="2" opacity="0.6" />
                  <path d="M80,72 L120,72" stroke="#f97316" strokeWidth="1" opacity="0.4" />
                </svg>
              ),
            },
          ].map((card) => (
            <div key={card.title} className="border border-orange-500/12 bg-[#0f0f0f] overflow-hidden hover:border-orange-500/35 transition-colors duration-200">
              <div className="h-[120px]">{card.art}</div>
              <div className="px-5 py-4 border-t border-orange-500/[0.08]">
                <h4 className="text-white text-[13px] font-bold tracking-[0.15em] uppercase mb-1">{card.title}</h4>
                <p className="text-orange-100/30 text-[12px] tracking-[0.08em]">{card.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="border-t border-orange-500/10 pt-20 text-center">
        <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase mb-5 font-semibold">
          ONLY 39 AVAILABLE WORLDWIDE
        </p>
        <h3 className="text-white font-black uppercase leading-[0.9] tracking-wide mb-6 text-[clamp(52px,8vw,96px)]">
          SECURE YOUR NUMBER
        </h3>
        <p className="text-orange-100/50 text-base leading-[1.8] max-w-xl mx-auto mb-10">
          Allocation is strictly limited. Deposits are being taken now against confirmed
          production slots. Each car is built to order with your chosen number between 01 and 39.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-orange-500 hover:bg-orange-400 text-black text-[13px] font-bold tracking-[0.15em] uppercase px-9 py-4 transition-all duration-200 hover:-translate-y-px border-none cursor-pointer">
            START ENQUIRY
          </button>
          <button className="border border-orange-100/20 hover:border-orange-500 text-orange-100/55 hover:text-orange-500 text-[13px] font-semibold tracking-[0.12em] uppercase px-9 py-4 transition-all duration-200 hover:-translate-y-px bg-transparent cursor-pointer">
            DOWNLOAD SPECIFICATION
          </button>
        </div>
      </div>
    </section>
  );
}

// ── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <div className="relative h-[90vh] min-h-[560px] bg-[radial-gradient(ellipse_at_65%_50%,#3a1a0a_0%,#1a0e06_35%,#0d0d0d_70%)] flex items-center px-[6vw] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/70 via-transparent to-transparent pointer-events-none" />
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18)_0%,transparent_70%)] pointer-events-none" />
      <span className="absolute right-[-2vw] bottom-[-4vh] text-orange-500/[0.04] font-black text-[clamp(120px,20vw,300px)] leading-none select-none pointer-events-none">
        ARTURA
      </span>
      <div className="relative z-10 max-w-[520px]">
        <p className="text-orange-500 text-[13px] tracking-[0.3em] uppercase mb-4 font-semibold opacity-90">
          Vantor Motors — Limited Edition
        </p>
        <p className="text-orange-100 font-light text-[clamp(18px,2.5vw,26px)] leading-snug tracking-[0.05em] mb-1">
          McLaren Artura Spider MCL39 Championship
        </p>
        <h1 className="text-white font-black text-[clamp(72px,10vw,130px)] leading-[0.9] tracking-wide">
          EDIT<span className="text-orange-500">I</span>ON
        </h1>
      </div>
    </div>
  );
}

// ── PAGE ─────────────────────────────────────────────────────────────────────
export default function ModelPage() {
  const [activeSection, setActiveSection] = useState();

  useEffect(() => {
    const observers = sections.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.25, rootMargin: "-64px 0px -30% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="bg-[#0d0d0d] text-[#e8e0d4] min-h-screen overflow-x-hidden">
      <Hero />
      <SectionNav activeSection={activeSection} scrollTo={scrollTo} />
      <OverviewSection />
      <DesignSection />
      <PerformanceSection />
      <InteriorSection />
    </div>
  );
}