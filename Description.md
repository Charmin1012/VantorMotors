VANTOR MOTORS DESIGN SYSTEM SPECIFICATION
============================================

Create ALL pages matching this EXACT McLaren specialist dealership theme:

COLOR SYSTEM:
- Backgrounds: from-black/100 → via-[#0a0a0a]/95 → to-[#181818]
- Primary: from-orange-400 → via-amber-400 → to-orange-500 gradients
- Glassmorphism: backdrop-blur-sm + border-orange-400/25
- CTAs: from-emerald-500/20 → to-green-500/20
- Text: text-orange-100, text-orange-200/80

TYPOGRAPHY:
- Headers: font-black text-5xl→9xl tracking-widest uppercase font-mono
- Body: font-mono tracking-wider text-xl→2xl
- ALL UPPERCASE for titles, buttons

FRAMER MOTION EASING (USE EVERYWHERE):
ease: [0.25, 0.46, 0.45, 0.94]

HEADER (Fixed z-50 h-27 lg:h-36):
- Scroll hide: >100px down, show on upscroll <50px
- Logo: "Vantor Motors" orange gradient + underline
- Desktop: Nav + Models dropdown (right w-[50vw] panel)
- Mobile: Hamburger → full left drawer + Models overlay

HERO SECTIONS (h-screen pb-32):
- Massive center title + subtitle + emerald CTA button
- Wave SVG bottom (fill-[#1a1a1add] opacity-50)

CARDS (h-[85vh] rounded-3xl):
- bg-gradient-to-br from-orange-500/3 to-amber-400/3
- border-orange-400/10 → hover:border-orange-400/35
- gradient overlay: from-black/85 via-black/50 to-transparent
- Specs badge + price + "Know More" button

ANIMATIONS:
- staggerChildren: 0.08, delayChildren: 0.4
- Hover: scale-105, -translate-y-1, shadow-orange-500/25
- Panels: height: "100vh" slide from right/top
- Mobile: full overlay z-[70] bg-gradient-to-b

MOBILE PATTERNS:
- lg:hidden everywhere
- Fullscreen overlays z-[60]→[70]
- Touch scrolling: WebkitOverflowScrolling: 'touch'

WAVE SVG (EVERY BOTTOM):
<path d="M985.66,92.83C906.67,72..."/>

CTA BUTTONS:
px-16 py-5 rounded-full font-black tracking-widest uppercase
shadow-2xl hover:shadow-*-/40 whileHover={{scale:1.05}}

RESPONSIVE:
container mx-auto px-6 lg:px-8
text-5xl md:7xl lg:9xl scaling







Feed To Write :

Let me write the project description first since that's your priority.

---

## Project Description (Feed this to AI for further report writing)

---

**Vantor Motors — McLaren Dealership Frontend Web Application**

Vantor Motors is a premium frontend web application built to represent a fictional authorized McLaren dealership based in Ahmedabad, India. The project was developed as part of a frontend development internship at a web design company. The entire application is a single-page-application (SPA) built using **React 18** with **Vite** as the build tool, styled exclusively with **Tailwind CSS v3** (utility-first, no custom CSS files), and animated using **Framer Motion**.

**Theme and Aesthetic:**
The design language is luxury automotive — dark backgrounds (`#0d0d0d`, `#080808`), sharp edges (no rounded corners on key UI elements), orange (`#f97316`) as the sole accent color, and typographic hierarchy using large uppercase headings. The aesthetic is directly inspired by brands like McLaren, Porsche, and Ferrari's official websites — editorial, minimal, and high-contrast. Every design decision was deliberate: no gradients on text (after revision), no emoji icons, no rounded pill buttons, no `font-mono` overuse. The site feels like a real dealership portal.

**Pages and Components built so far:**

1. **Header (`Header.jsx`)** — Fixed navigation bar that hides on scroll down and reappears on scroll up (using `IntersectionObserver` + scroll event). Transparent on load, gains a dark background with blur after scrolling 40px. Desktop: logo, nav links with animated underline, language toggle, Models button that opens a right-side drawer panel. Mobile: hamburger with animated line-to-cross transition, slide-in drawer from left. The Models panel (desktop) is a 480px right-side drawer with a sliding car image interaction on hover — car image slides in from left, model name pushes right simultaneously using Framer Motion `animate` prop with matched `cubic-bezier` timing.

2. **Home Page (`Home.jsx`)** — Structured in four parts: (a) Hero section — full viewport height, large typographic headline "BUILT FOR THE APEX", stat bar anchored to bottom with four key figures, two CTA buttons. (b) Marquee ticker strip — infinite scrolling text using Framer Motion `animate x` loop. (c) Models section — three car model cards in alternating left/right layout, each with a parallax scroll effect on the car image using `useScroll` + `useTransform` from Framer Motion, spec grid (power, 0–62, top speed), price, and navigation to detail page. (d) CTA section — full-width enquiry prompt.

3. **Footer (`Footer.jsx`)** — Four-column layout: brand identity + social links, Models column, Navigation column, Contact details. Top strip with enquiry CTA. Bottom bar with copyright and legal links. Fully consistent with the dark/orange design system.

4. **Car Detail Page (`ModelPage.jsx` / `Artura.jsx`)** — The most complex component. Built for the McLaren Artura Championship Edition. Contains: (a) Hero section with large background text, radial glow, and headline. (b) A **sticky section navigation bar** — starts positioned normally at the bottom of the hero, becomes `position: sticky; top: 0` once the hero scrolls out of viewport using `IntersectionObserver` on a sentinel element. Features a **sliding orange indicator** that physically translates between nav buttons using `getBoundingClientRect()` measurements and CSS transition on `left` and `width` properties. Clicking nav buttons smooth-scrolls to sections with 64px offset for the sticky bar. Active section is tracked using multiple `IntersectionObserver` instances. (c) Four content sections — Overview (stats, car SVG), Design (two-column text + livery art, feature grid), Performance (spec grid with **count-up number animation** on scroll — numbers increment from 0 to target using `requestAnimationFrame` with cubic ease-out curve, triggered once by `IntersectionObserver`; includes comparison bar chart), Interior (highlights list, detail cards, final CTA).

**Key Technical Decisions:**
- **Vite over Create React App** — faster HMR, leaner build output, ES module native dev server
- **Tailwind CSS only** — no `<style>` tags or CSS files to prevent style leakage between pages/components; all styling scoped via utility classes
- **Framer Motion** — used selectively for entrance animations, the models panel drawer, parallax, and the header hide/show; not applied indiscriminately
- **IntersectionObserver** — used in three distinct ways: header scroll behavior, sticky nav sentinel, active section tracking, and count-up trigger
- **React Router v6** — `useNavigate` for programmatic navigation between pages
- **No external UI libraries** — all components are hand-built; no shadcn, no MUI, no Chakra

**Design Iteration:**
The project went through visible design evolution. Initial versions used: gradient text on logos, `font-mono` on all text, emerald green as a secondary accent color, rounded pill buttons, emoji social icons, SVG wave backgrounds on the header, and a full-screen dropdown for the models menu. These were progressively replaced with: flat sharp typography, a single orange accent, square/rectangular buttons, text-based icon labels, a clean transparent header, and a drawer-based panel — each change justified by reference to how actual luxury automotive brands present themselves online.

**Current Status:**
Home page, Header, Footer are complete. Car detail page is in progress — Overview, Design, Performance, and Interior sections are built for the Artura model. The Spider and W1 detail pages follow the same component structure and are pending.

---

That description covers everything the AI needs to write accurate, specific sections of your report. Now do you want me to start on the LaTeX document?