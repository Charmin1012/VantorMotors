import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MODELS = [
  { name: "McLaren Artura", href: "/model/artura" },
  { name: "McLaren 750S Spider", href: "/model/spider" },
  { name: "McLaren W1", href: "/model/w1" },
];

const NAV = [
  { name: "Home", href: "/" },
  { name: "Experience", href: "/experience" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const LEGAL = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Use", href: "/terms" },
  { name: "Cookie Policy", href: "/cookies" },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#080808] border-t border-orange-500/10 text-[#e8e0d4]">

      {/* Top strip */}
      <div className="border-b border-orange-500/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-orange-500 text-[11px] tracking-[0.3em] uppercase font-semibold mb-2">
              Authorized McLaren Dealer — Ahmedabad, India
            </p>
            <p className="text-orange-100/35 text-[13px] leading-[1.7] max-w-md">
              Private sales, bespoke configuration, and worldwide delivery. 
              Speak to a specialist today.
            </p>
          </div>
          <button className="flex-shrink-0 bg-orange-500 hover:bg-orange-400 text-black font-black text-[11px] tracking-[0.2em] uppercase px-10 py-4 transition-colors duration-200 border-none cursor-pointer">
            START AN ENQUIRY
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <button
            onClick={() => navigate("/")}
            className="flex items-baseline gap-2 mb-5 bg-transparent border-none cursor-pointer group"
          >
            <span className="font-black text-[20px] tracking-tight text-white group-hover:text-orange-400 transition-colors duration-200">
              VANTOR
            </span>
            <span className="text-[10px] tracking-[0.35em] uppercase text-orange-500/60 font-semibold">
              Motors
            </span>
          </button>
          <p className="text-orange-100/35 text-[13px] leading-[1.8] max-w-[220px] mb-8">
            McLaren specialist dealership. Precision engineering, uncompromising performance.
          </p>
          {/* Social icons — text-based, no emojis */}
          <div className="flex gap-4">
            {[
              { label: "IG", href: "https://instagram.com/vantormotors" },
              { label: "FB", href: "https://facebook.com/vantormotors" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-orange-500/20 hover:border-orange-500 flex items-center justify-center text-orange-100/35 hover:text-orange-500 text-[11px] font-black tracking-wider transition-all duration-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Models */}
        <div>
          <p className="text-white text-[11px] font-bold tracking-[0.25em] uppercase mb-6">
            Models
          </p>
          <ul className="flex flex-col gap-3">
            {MODELS.map((m) => (
              <li key={m.name}>
                <button
                  onClick={() => navigate(m.href)}
                  className="text-orange-100/40 hover:text-white text-[13px] tracking-wide transition-colors duration-200 bg-transparent border-none cursor-pointer text-left p-0 group flex items-center gap-2"
                >
                  <span className="w-3 h-px bg-orange-500/0 group-hover:bg-orange-500/60 transition-all duration-200 flex-shrink-0" />
                  {m.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-white text-[11px] font-bold tracking-[0.25em] uppercase mb-6">
            Navigate
          </p>
          <ul className="flex flex-col gap-3">
            {NAV.map((n) => (
              <li key={n.name}>
                <a
                  href={n.href}
                  className="text-orange-100/40 hover:text-white text-[13px] tracking-wide transition-colors duration-200 group flex items-center gap-2"
                >
                  <span className="w-3 h-px bg-orange-500/0 group-hover:bg-orange-500/60 transition-all duration-200 flex-shrink-0" />
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white text-[11px] font-bold tracking-[0.25em] uppercase mb-6">
            Contact
          </p>
          <div className="flex flex-col gap-4">
            {[
              { label: "Location", value: "Ahmedabad, Gujarat, India" },
              { label: "Phone", value: "+91 123 456 7890" },
              { label: "Hours", value: "Mon–Sat, 10:00–19:00" },
            ].map((c) => (
              <div key={c.label}>
                <p className="text-orange-500/50 text-[10px] tracking-[0.2em] uppercase font-semibold mb-0.5">{c.label}</p>
                <p className="text-orange-100/45 text-[13px] leading-[1.6]">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-orange-500/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-orange-100/20 text-[11px] tracking-[0.15em] uppercase">
            © 2026 Vantor Motors. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="text-orange-100/20 hover:text-orange-100/50 text-[11px] tracking-[0.12em] uppercase transition-colors duration-200"
              >
                {l.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}