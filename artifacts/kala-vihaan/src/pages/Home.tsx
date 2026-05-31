import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { Menu, ChevronDown } from "lucide-react";

import imgHeroBg from "@assets/generated_images/luxury_interior_design_studio_bc2e.png";
import imgResidential from "@assets/generated_images/elegant_modern_bedroom_interior_e7e2.png";
import imgArchitecture from "@assets/generated_images/architectural_3d_rendering_visualization_e89f.png";
import imgSpace from "@assets/generated_images/perfectly_planned_open_plan_e6bb.png";
import imgCommercial from "@assets/generated_images/premium_office_interior_design_629b.png";
import imgLandscape from "@assets/generated_images/lush_indian_garden_landscape_537e.png";
import imgConstruction from "@assets/generated_images/high_end_home_renovation_f7db.png";
import imgStudio from "@assets/generated_images/interior_design_studio_at_9602.png";
import imgFooter from "@assets/generated_images/luxury_interior_design_grand_4514.png";
import imgIntro from "@assets/generated_images/serene_minimalist_indian_living_f3e7.png";

gsap.registerPlugin(ScrollTrigger);

const TRAIL_IMAGES = [
  imgHeroBg,
  imgResidential,
  imgArchitecture,
  imgSpace,
  imgCommercial,
  imgLandscape,
  imgConstruction,
  imgStudio,
  imgFooter,
  imgIntro,
];

const SERVICES = [
  {
    num: "01",
    title: "RESIDENTIAL",
    desc: "Intimate sanctuaries tailored to your lifestyle — bedroom, living room, kitchen, bathroom.",
    tags: ["Bedroom Design", "Living Room", "Kitchen", "Bathroom", "Dining Room", "Custom Home"],
    img: imgResidential,
  },
  {
    num: "02",
    title: "ARCHITECTURE",
    desc: "Structural visions brought to life — 3D renderings, architectural design, building design.",
    tags: ["3D Renderings", "Architectural Design", "Building Design", "Exterior Design", "Consultation"],
    img: imgArchitecture,
  },
  {
    num: "03",
    title: "SPACE PLANNING",
    desc: "Optimising flow, function, and spatial harmony through thoughtful layout and storage.",
    tags: ["Layout Planning", "Flooring Selection", "Storage Solutions", "Room Planning", "Space Planning"],
    img: imgSpace,
  },
  {
    num: "04",
    title: "COMMERCIAL",
    desc: "Immersive environments for brands and businesses — offices, restaurants, hospitality.",
    tags: ["Office Design", "Restaurant Design", "Hospitality Design", "Commercial Interiors"],
    img: imgCommercial,
  },
  {
    num: "05",
    title: "LANDSCAPE",
    desc: "Seamlessly blending the built environment with nature through garden and landscape design.",
    tags: ["Garden Landscaping", "Garden Design", "Garden Decorating", "Landscape Construction"],
    img: imgLandscape,
  },
  {
    num: "06",
    title: "CONSTRUCTION",
    desc: "End-to-end execution — renovation, construction management, supervision, consultancy.",
    tags: ["Home Renovation", "Construction Management", "Supervision", "Consultancy Services"],
    img: imgConstruction,
  },
];

export default function Home() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);

  const introRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const horizontalRef = useRef<HTMLDivElement>(null);
  const horizontalContainerRef = useRef<HTMLDivElement>(null);

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);

  // Loader animation
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (loaderRef.current) loaderRef.current.style.display = "none";
      },
    });
    tl.fromTo(monogramRef.current, { y: "100%" }, { y: "0%", duration: 1, ease: "power4.out" })
      .to(progressRef.current, { width: "100%", duration: 1.2, ease: "expo.inOut" }, "<")
      .to(monogramRef.current, { y: "-100%", duration: 0.8, ease: "power4.in" }, "+=0.3")
      .to(loaderRef.current, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut" }, "-=0.4");
    return () => { tl.kill(); };
  }, []);

  // Hero image trail
  useEffect(() => {
    let zIndex = 1;
    let currentIndex = 0;
    let lastPos = { x: 0, y: 0 };

    const dist = (p1: { x: number; y: number }, p2: { x: number; y: number }) =>
      Math.hypot(p1.x - p2.x, p1.y - p2.y);

    const showNextImage = (pos: { x: number; y: number }) => {
      const el = imageRefs.current[currentIndex];
      if (!el) return;
      const inner = el.querySelector(".content__img-inner") as HTMLElement | null;
      gsap.killTweensOf(el);
      if (inner) gsap.killTweensOf(inner);
      zIndex++;
      el.style.zIndex = String(zIndex);
      const rect = el.getBoundingClientRect();
      gsap.set(el, { x: pos.x - rect.width / 2, y: pos.y - rect.height / 2, opacity: 1, scale: 0.2 });
      if (inner) gsap.set(inner, { scale: 2 });
      gsap.to(el, { scale: 1, duration: 1.2, ease: "expo.out" });
      if (inner) gsap.to(inner, { scale: 1, duration: 1.2, ease: "expo.out" });
      gsap.to(el, { opacity: 0, scale: 0.2, delay: 0.5, duration: 1, ease: "power3.out" });
      currentIndex = (currentIndex + 1) % TRAIL_IMAGES.length;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;
      const pos = { x: e.clientX, y: e.clientY };
      if (dist(lastPos, pos) > 80) { lastPos = pos; showNextImage(pos); }
      if (cursorRef.current) {
        gsap.to(cursorRef.current, { x: e.clientX - 5, y: e.clientY - 5, duration: 0.1, ease: "none" });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {

      // Word scrub reveal
      const words = document.querySelectorAll(".scrub-word");
      gsap.to(words, {
        opacity: 1,
        stagger: 0.08,
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 75%",
          end: "bottom 45%",
          scrub: 1,
        },
      });

      // Card stack — CSS sticky handles the stacking.
      // GSAP only applies scale/blur to the card BELOW when the next one scrolls over it.
      cardsRef.current.forEach((card, i) => {
        if (!card || i >= cardsRef.current.length - 1) return;
        const inner = card.querySelector(".card-inner");
        if (!inner) return;
        const rot = i % 2 === 0 ? 1.5 : -1.5;
        gsap.to(inner, {
          scale: 0.93,
          rotation: rot,
          filter: "blur(3px)",
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: cardsRef.current[i + 1],
            start: "top bottom",
            end: "top 15%",
            scrub: true,
          },
        });
      });

      // Horizontal scroll — capabilities
      if (horizontalRef.current && horizontalContainerRef.current) {
        const wrap = horizontalContainerRef.current;
        gsap.to(wrap, {
          xPercent: -200 / 3 * 2,
          ease: "none",
          scrollTrigger: {
            trigger: horizontalRef.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + (wrap.scrollWidth - window.innerWidth),
            invalidateOnRefresh: true,
          },
        });
      }

      // Stats fade-up
      gsap.from(".stat-item", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".stats-section", start: "top 80%" },
      });

      // Intro image parallax
      gsap.from(".intro-img", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: introRef.current, start: "top 80%" },
      });

      // Services header
      gsap.from(".services-header", {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-header", start: "top 85%" },
      });

    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="noise-overlay" />

      {/* Loader */}
      <div
        ref={loaderRef}
        className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center text-white overflow-hidden"
        data-testid="loader"
      >
        <div className="overflow-hidden mb-8">
          <div
            ref={monogramRef}
            className="text-9xl font-medium tracking-tighter"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            KV
          </div>
        </div>
        <div className="w-64 h-px bg-white/20 relative">
          <div ref={progressRef} className="absolute top-0 left-0 h-full bg-white w-0" />
        </div>
      </div>

      {/* Custom dot cursor */}
      <div ref={cursorRef} className="fixed w-[10px] h-[10px] bg-white rounded-full pointer-events-none z-[100] mix-blend-exclusion hidden md:block" />

      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-exclusion text-white"
        data-testid="nav"
      >
        <div className="text-2xl font-medium tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          KV&A
        </div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-mono">
          <a href="#services" className="hover:opacity-60 transition-opacity" data-testid="link-services">Services</a>
          <a href="#studio" className="hover:opacity-60 transition-opacity" data-testid="link-studio">Studio</a>
          <a href="#capabilities" className="hover:opacity-60 transition-opacity" data-testid="link-capabilities">Work</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity" data-testid="link-contact">Contact</a>
        </div>
        <div className="md:hidden">
          <Menu className="w-6 h-6" data-testid="button-menu" />
        </div>
      </nav>

      {/* ─── MAIN WRAPPER ─── */}
      <main className="wrapper">

        {/* ── HERO ── */}
        <section
          ref={heroRef}
          className="relative h-screen w-full overflow-hidden cursor-none bg-[#F5F5F7]"
        >
          {/* Trail images */}
          {TRAIL_IMAGES.map((src, i) => (
            <div key={i} ref={el => { imageRefs.current[i] = el; }} className="content__img">
              <div className="content__img-inner" style={{ backgroundImage: "url(" + src + ")" }} />
            </div>
          ))}

          {/* Text overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-12 pt-32 pb-12 pointer-events-none z-30 mix-blend-difference text-white">
            <div className="text-xs uppercase tracking-widest font-mono opacity-60">Move your cursor</div>
            <div>
              <h1
                className="font-medium leading-[0.85] tracking-[-0.06em] uppercase"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(3rem, 11vw, 10rem)" }}
              >
                KALA VIHAAN
              </h1>
              <div className="text-lg md:text-2xl tracking-widest mt-3 font-light">&amp; ASSOCIATES</div>
              <div className="flex justify-between items-end mt-6">
                <p className="text-xs md:text-sm font-mono opacity-80">Interior Architecture · Spatial Design · Landscape</p>
                <ChevronDown className="w-6 h-6 animate-bounce" />
              </div>
            </div>
          </div>
        </section>

        {/* ── INTRO / PHILOSOPHY ── */}
        <section
          id="intro"
          ref={introRef}
          className="pt-32 pb-32 px-6 md:px-20 bg-[#F5F5F7] max-w-[1600px] mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-12 border-t border-black/10 pt-4">
              <span className="text-xs font-mono text-gray-400 tracking-widest uppercase">01 — Philosophy</span>
              {/* AI intro portrait */}
              <div className="intro-img overflow-hidden rounded-xl aspect-[3/4] hidden lg:block">
                <img
                  src={imgIntro}
                  alt="Interior space"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="font-mono text-xs text-gray-400 tracking-widest">
                ★ 4.8 — Rated by 103 clients
              </div>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2
                className="font-medium leading-[1.05] tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
              >
                {"Every space tells a story. We listen first, then shape environments that celebrate the life within them.".split(" ").map((word, i) => (
                  <span key={i} className="scrub-word inline-block mr-[0.3em]">{word}</span>
                ))}
              </h2>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="px-4 md:px-8 pb-32 bg-[#F5F5F7]">
          <div className="services-header flex justify-between items-end mb-16 px-2 md:px-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Case Studies</span>
              </div>
              <h2
                className="font-medium tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                OUR<br />SERVICES
              </h2>
            </div>
            <button
              className="hidden md:flex items-center gap-2 text-xs font-mono uppercase tracking-widest hover:opacity-50 transition-opacity"
              data-testid="button-view-all"
            >
              All Services →
            </button>
          </div>

          {/* Sticky card stack — CSS sticky only, GSAP only scrubs scale/blur */}
          <div className="w-full max-w-7xl mx-auto">
            {SERVICES.map((srv, i) => (
              <div
                key={i}
                ref={el => { cardsRef.current[i] = el; }}
                className="card-item"
              >
                <div className="card-inner w-full md:w-[95%] h-full bg-white border border-black/[0.06] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.5fr]">
                  {/* Left: info */}
                  <div className="p-8 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/[0.06] h-[40%] lg:h-full order-2 lg:order-1">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-gray-400">{srv.num} / 06</span>
                        <span
                          className="p-2 border border-black/[0.06] rounded-full hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-center"
                          data-testid={"button-service-link-" + i}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </span>
                      </div>
                      <h3
                        className="font-medium tracking-tight mt-6"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.4rem, 2.5vw, 2rem)" }}
                      >
                        {srv.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mt-3 max-w-xs">{srv.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-8">
                      {srv.tags.map(t => (
                        <span
                          key={t}
                          className="px-3 py-1 bg-gray-50 border border-black/[0.06] rounded-full text-[10px] uppercase tracking-wider font-medium text-gray-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: AI image */}
                  <div className="relative h-[60%] lg:h-full order-1 lg:order-2 overflow-hidden bg-gray-100">
                    <img
                      src={srv.img}
                      alt={srv.title}
                      className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                      data-testid={"img-service-" + i}
                    />
                    {/* Category label overlay */}
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-full">
                      {srv.title}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── STUDIO STATS ── */}
        <section id="studio" className="stats-section relative bg-[#0A0A0A] text-white py-32 px-6 md:px-20 overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <img src={imgStudio} alt="Studio" className="w-full h-full object-cover opacity-15 grayscale" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-12">
              {[
                { val: "103", label: "Client Reviews" },
                { val: "4.8", label: "Star Rating" },
                { val: "10+", label: "Years Experience" },
                { val: "500+", label: "Projects Delivered" },
              ].map(({ val, label }) => (
                <div key={label} className="stat-item border-t border-white/20 pt-4">
                  <div
                    className="font-medium mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 4vw, 3.5rem)" }}
                  >
                    {val}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-50">{label}</div>
                </div>
              ))}
            </div>
            <div>
              <p className="text-2xl md:text-4xl leading-relaxed font-light opacity-90">
                Kala Vihaan &amp; Associates is a full-service design firm rooted in Bhopal, transforming residential and commercial spaces into timeless environments.
              </p>
              <div className="flex flex-wrap gap-2 mt-10">
                {["Interior Design", "Architecture", "Landscape", "3D Rendering", "Construction"].map(s => (
                  <span key={s} className="px-3 py-1 border border-white/20 rounded-full text-[10px] uppercase tracking-widest font-mono text-white/60">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── HORIZONTAL CAPABILITIES ── */}
        <section id="capabilities" ref={horizontalRef} className="h-screen w-full overflow-hidden bg-[#F5F5F7] border-t border-black/[0.06]">
          <div ref={horizontalContainerRef} className="flex h-full" style={{ width: "300vw" }}>
            {[
              { num: "01", title: "DESIGN", desc: "We create spaces that breathe, with attention to every detail of material, light, and proportion.", bg: "#F5F5F7", img: imgResidential },
              { num: "02", title: "BUILD", desc: "From concept to completion, we manage every phase of your project with precision and care.", bg: "#F0F0F2", img: imgConstruction },
              { num: "03", title: "TRANSFORM", desc: "Interiors that evolve with you. Spaces that grow more meaningful over time.", bg: "#FFFFFF", img: imgSpace },
            ].map(({ num, title, desc, bg, img }) => (
              <div
                key={title}
                className="h-panel w-screen h-full flex border-r border-black/[0.06]"
                style={{ backgroundColor: bg }}
              >
                <div className="w-1/2 flex flex-col justify-center px-12 md:px-24">
                  <div className="font-mono text-xs uppercase tracking-widest mb-10 opacity-40">{num} — Capability</div>
                  <h2
                    className="font-medium leading-[0.9] tracking-tighter uppercase"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(4rem, 8vw, 8rem)" }}
                  >
                    {title}
                  </h2>
                  <p className="mt-8 text-base md:text-xl max-w-sm opacity-60 leading-relaxed font-light">{desc}</p>
                </div>
                <div className="w-1/2 h-full overflow-hidden">
                  <img src={img} alt={title} className="w-full h-full object-cover grayscale opacity-80" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-32 px-6 md:px-20 bg-[#F5F5F7] max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest mb-12 border-t border-black/10 pt-4 text-gray-400">
                02 — Find Us
              </div>
              <div className="space-y-10">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-40 mb-2">Address</div>
                  <div className="text-lg md:text-xl leading-relaxed">
                    17 Junior HIG, No 6 Locality<br />
                    Shivaji Nagar, Bhopal<br />
                    Madhya Pradesh 462011
                  </div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-40 mb-2">Phone</div>
                  <a href="tel:09993651245" className="text-lg md:text-xl hover:opacity-60 transition-opacity" data-testid="link-phone">
                    099936 51245
                  </a>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-40 mb-2">Hours</div>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between border-b border-black/5 pb-2">
                      <span>Monday – Saturday</span><span>11 am – 8 pm</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Sunday</span><span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-black/[0.06] p-8 md:p-12 rounded-2xl">
              <h3
                className="font-medium tracking-tight mb-2"
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Get in touch
              </h3>
              <p className="text-gray-400 font-mono text-xs uppercase tracking-widest mb-10">
                We'd love to hear about your project.
              </p>
              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors text-sm"
                  data-testid="input-name"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors text-sm"
                  data-testid="input-email"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors text-sm"
                  data-testid="input-phone"
                />
                <textarea
                  placeholder="Tell us about your space…"
                  rows={4}
                  className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors resize-none text-sm"
                  data-testid="textarea-message"
                />
                <button
                  type="submit"
                  className="w-full bg-[#0A0A0A] text-white py-4 text-xs uppercase tracking-widest font-mono hover:bg-black/80 transition-colors"
                  data-testid="button-submit"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>
      {/* ─── END WRAPPER ─── */}

      {/* ── STICKY FOOTER REVEAL ── */}
      <footer className="footer-sticky bg-[#050505] text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={imgFooter}
            alt="Kala Vihaan studio"
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col justify-center h-full gap-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mx-auto">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest text-gray-300 font-mono">Accepting new commissions</span>
          </div>

          <a href="mailto:hello@kalavihaan.com" className="group block" data-testid="link-start-project">
            <h2
              className="font-medium tracking-tighter text-white group-hover:text-gray-300 transition-colors duration-500 leading-none"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(3rem, 9vw, 9rem)" }}
            >
              START A PROJECT
            </h2>
            <div className="h-px w-0 group-hover:w-full bg-white/50 mx-auto transition-all duration-700 ease-out mt-6" />
          </a>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left border-t border-white/10 pt-10">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono font-semibold">Socials</span>
              {["Instagram", "Facebook", "LinkedIn"].map(s => (
                <a key={s} href="#" className="text-xs text-gray-400 hover:text-white transition-colors font-mono" data-testid={"link-social-" + s.toLowerCase()}>{s}</a>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono font-semibold">Office</span>
              <p className="text-xs text-gray-400 font-mono leading-relaxed">17 Junior HIG<br />Shivaji Nagar<br />Bhopal, MP 462011</p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono font-semibold">Contact</span>
              <a href="tel:09993651245" className="text-xs text-gray-400 hover:text-white transition-colors font-mono" data-testid="link-footer-phone">099936 51245</a>
              <a href="mailto:info@kalavihaan.com" className="text-xs text-gray-400 hover:text-white transition-colors font-mono" data-testid="link-footer-email">info@kalavihaan.com</a>
            </div>
            <div className="flex flex-col justify-between">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-mono">© 2025</span>
              <span className="text-[10px] text-gray-600 uppercase tracking-widest font-mono">Kala Vihaan &amp; Associates</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
