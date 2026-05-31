import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { Menu, ChevronDown } from "lucide-react";
import { Link } from "wouter";

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80",
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80",
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1600&q=80",
  "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=1600&q=80",
  "https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=1600&q=80",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=80"
];

const SERVICES = [
  {
    num: "01",
    title: "RESIDENTIAL",
    desc: "Crafting intimate sanctuaries tailored to your lifestyle.",
    tags: ["bedroom", "living room", "kitchen", "bathroom", "dining", "custom home"],
    pattern: "⬡⬡⬡",
  },
  {
    num: "02",
    title: "ARCHITECTURE",
    desc: "Structural visions brought to life with precision.",
    tags: ["3D renderings", "architectural design", "building design", "exterior", "consultation"],
    pattern: "△△△",
  },
  {
    num: "03",
    title: "SPACE PLANNING",
    desc: "Optimizing flow, function, and spatial harmony.",
    tags: ["layout planning", "flooring", "storage", "room planning", "space planning"],
    pattern: "☐☐☐",
  },
  {
    num: "04",
    title: "COMMERCIAL",
    desc: "Immersive environments for brands and businesses.",
    tags: ["office design", "restaurant", "hospitality", "commercial interiors"],
    pattern: "◇◇◇",
  },
  {
    num: "05",
    title: "LANDSCAPE",
    desc: "Seamlessly blending the built environment with nature.",
    tags: ["garden landscaping", "garden design", "garden decorating", "landscape construction"],
    pattern: "⚬⚬⚬",
  },
  {
    num: "06",
    title: "CONSTRUCTION",
    desc: "End-to-end execution of complex transformations.",
    tags: ["renovation", "construction management", "supervision", "consultancy"],
    pattern: "▱▱▱",
  }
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

  // Lenis
  useEffect(() => {
    const lenis = new Lenis({ 
      duration: 1.2, 
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    return () => { 
      lenis.destroy(); 
      gsap.ticker.remove((time) => lenis.raf(time * 1000)); 
    };
  }, []);

  // Loader Animation
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (loaderRef.current) loaderRef.current.style.display = 'none';
      }
    });
    
    tl.fromTo(monogramRef.current, { y: '100%' }, { y: '0%', duration: 1, ease: 'power4.out' })
      .to(progressRef.current, { width: '100%', duration: 1.2, ease: 'expo.inOut' }, "<")
      .to(monogramRef.current, { y: '-100%', duration: 0.8, ease: 'power4.in' }, "+=0.3")
      .to(loaderRef.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, "-=0.4");
      
    return () => { tl.kill(); };
  }, []);

  // Image Trail
  useEffect(() => {
    let zIndex = 1;
    let currentIndex = 0;
    let lastPos = { x: 0, y: 0 };
    let isMouseMoving = false;
    
    const distance = (p1: {x:number, y:number}, p2: {x:number, y:number}) => {
      return Math.hypot(p1.x - p2.x, p1.y - p2.y);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      if (e.clientY > rect.bottom) return;

      const pos = { x: e.clientX, y: e.clientY };
      
      if (distance(lastPos, pos) > 80) {
        lastPos = pos;
        showNextImage(pos);
      }

      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX - 5,
          y: e.clientY - 5,
          duration: 0.1,
          ease: "none"
        });
      }
    };

    const showNextImage = (pos: {x: number, y: number}) => {
      const el = imageRefs.current[currentIndex];
      if (!el) return;
      
      const inner = el.querySelector('.content__img-inner');
      
      gsap.killTweensOf(el);
      gsap.killTweensOf(inner);
      
      zIndex++;
      el.style.zIndex = zIndex.toString();
      
      const rect = el.getBoundingClientRect();
      gsap.set(el, {
        x: pos.x - rect.width / 2,
        y: pos.y - rect.height / 2,
        opacity: 1,
        scale: 0.2
      });
      
      gsap.set(inner, { scale: 2 });
      
      gsap.to(el, { scale: 1, duration: 1.2, ease: 'expo.out' });
      gsap.to(inner, { scale: 1, duration: 1.2, ease: 'expo.out' });
      
      gsap.to(el, {
        opacity: 0,
        scale: 0.2,
        delay: 0.5,
        duration: 1,
        ease: 'power3.out'
      });
      
      currentIndex = (currentIndex + 1) % IMAGES.length;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Text Scrub & Stack & Scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro scrub
      const words = document.querySelectorAll('.scrub-word');
      gsap.to(words, {
        opacity: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: introRef.current,
          start: "top 70%",
          end: "bottom 50%",
          scrub: 1,
        }
      });

      // Cards Stack
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const inner = card.querySelector('.card-inner');
        if (!inner) return;
        
        ScrollTrigger.create({
          trigger: card,
          start: "top 10vh",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });

        if (i < cardsRef.current.length - 1) {
          gsap.to(inner, {
            scale: 0.92,
            opacity: 0.5,
            filter: "blur(4px)",
            rotateX: -5,
            scrollTrigger: {
              trigger: cardsRef.current[i + 1],
              start: "top bottom",
              end: "top 10vh",
              scrub: 1,
            }
          });
        }
      });

      // Horizontal Scroll
      if (horizontalRef.current && horizontalContainerRef.current) {
        const panels = document.querySelectorAll('.h-panel');
        gsap.to(horizontalContainerRef.current, {
          xPercent: -100 * (panels.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: horizontalRef.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + horizontalContainerRef.current!.offsetWidth
          }
        });
      }
      
      // Stats fade up
      gsap.from('.stat-item', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 80%"
        }
      });
      
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="noise-overlay" />
      
      {/* Loader */}
      <div ref={loaderRef} className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center text-white overflow-hidden" data-testid="loader">
        <div className="overflow-hidden mb-8">
          <div ref={monogramRef} className="text-9xl font-medium tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            KV
          </div>
        </div>
        <div className="w-64 h-px bg-white/20 relative">
          <div ref={progressRef} className="absolute top-0 left-0 h-full bg-white w-0" />
        </div>
      </div>

      {/* Custom Cursor for Hero */}
      <div ref={cursorRef} className="fixed w-[10px] h-[10px] bg-white rounded-full pointer-events-none z-[100] mix-blend-exclusion hidden md:block" />

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-exclusion text-white" data-testid="nav">
        <div className="text-2xl font-medium tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>KV&A</div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-mono">
          <a href="#work" className="hover:opacity-60 transition-opacity">Work</a>
          <a href="#services" className="hover:opacity-60 transition-opacity">Services</a>
          <a href="#studio" className="hover:opacity-60 transition-opacity">Studio</a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
        </div>
        <div className="md:hidden">
          <Menu className="w-6 h-6" />
        </div>
      </nav>

      {/* Main Wrapper */}
      <main className="wrapper">
        
        {/* Hero */}
        <section ref={heroRef} className="relative h-screen w-full flex flex-col justify-between p-6 md:p-12 overflow-hidden cursor-none bg-[#F5F5F7]">
          {IMAGES.map((src, i) => (
            <div key={i} ref={el => imageRefs.current[i] = el} className="content__img">
              <div className="content__img-inner" style={{ backgroundImage: "url(" + src + ")" }} />
            </div>
          ))}
          
          <div className="absolute inset-0 z-30 pointer-events-none mix-blend-difference text-white flex flex-col justify-between p-6 md:p-12 pt-32 pb-12">
            <div className="text-xs uppercase tracking-widest font-mono opacity-60">Move your cursor</div>
            <div>
              <h1 className="text-[12vw] md:text-[10vw] font-medium leading-[0.85] tracking-[-0.06em] uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                KALA VIHAAN
              </h1>
              <div className="text-xl md:text-2xl tracking-widest mt-2">& ASSOCIATES</div>
            </div>
            <div className="flex justify-between items-end">
              <div className="text-sm md:text-base font-mono">Interior Architecture · Spatial Design · Landscape</div>
              <ChevronDown className="w-8 h-8 animate-bounce" />
            </div>
          </div>
        </section>

        {/* Intro */}
        <section id="intro" ref={introRef} className="pt-40 pb-40 px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 bg-[#F5F5F7]">
          <div className="md:col-span-4 flex flex-col justify-between h-full border-t border-black/10 pt-4">
            <div className="font-mono text-sm uppercase tracking-widest">01 — Philosophy</div>
            <div className="font-mono text-xs opacity-60 mt-24 md:mt-0">★ 4.8 — Rated by 103 clients</div>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {"Every space tells a story. We listen first, then shape environments that celebrate the life within them.".split(" ").map((word, i) => (
                <span key={i} className="scrub-word inline-block mr-3 md:mr-4">{word}</span>
              ))}
            </h2>
          </div>
        </section>

        {/* Services Stack */}
        <section id="services" className="px-6 md:px-12 py-32 bg-[#F5F5F7]">
          <div className="mb-24">
            <div className="font-mono text-sm uppercase tracking-widest border-b border-black/10 pb-4">Our Services</div>
          </div>
          <div className="relative">
            {SERVICES.map((srv, i) => (
              <div key={i} ref={el => cardsRef.current[i] = el} className="card-item w-full">
                <div className="card-inner w-full h-full bg-white rounded-3xl p-8 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-12 shadow-2xl border border-black/5">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="font-mono text-sm opacity-50 mb-8">{srv.num} / 06</div>
                      <h3 className="text-2xl mb-4 font-mono uppercase tracking-widest">{srv.title}</h3>
                      <p className="text-xl md:text-2xl text-black/60 max-w-sm leading-relaxed">{srv.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-12 md:mt-0">
                      {srv.tags.map(t => (
                        <span key={t} className="px-4 py-2 rounded-full border border-black/10 text-xs font-mono uppercase">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center relative overflow-hidden bg-[#F5F5F7] rounded-2xl">
                    <div className="absolute inset-0 opacity-5 text-[20vw] flex items-center justify-center overflow-hidden pointer-events-none select-none">
                      {srv.pattern}
                    </div>
                    <div className="text-5xl lg:text-7xl font-medium tracking-tighter text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {srv.title}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Studio Info */}
        <section id="studio" className="stats-section bg-[#0A0A0A] text-white py-32 px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="grid grid-cols-2 gap-12">
              <div className="stat-item border-t border-white/20 pt-4">
                <div className="text-4xl md:text-5xl font-medium mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>103</div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-60">Reviews</div>
              </div>
              <div className="stat-item border-t border-white/20 pt-4">
                <div className="text-4xl md:text-5xl font-medium mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>4.8</div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-60">Star Rating</div>
              </div>
              <div className="stat-item border-t border-white/20 pt-4">
                <div className="text-4xl md:text-5xl font-medium mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>10+</div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-60">Years Experience</div>
              </div>
              <div className="stat-item border-t border-white/20 pt-4">
                <div className="text-4xl md:text-5xl font-medium mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>500+</div>
                <div className="text-xs font-mono uppercase tracking-widest opacity-60">Projects Delivered</div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-2xl md:text-4xl leading-relaxed font-light opacity-90">
                Kala Vihaan & Associates is a full-service design firm rooted in Bhopal, transforming residential and commercial spaces into timeless environments.
              </p>
            </div>
          </div>
        </section>

        {/* Horizontal Capabilities */}
        <section id="capabilities" ref={horizontalRef} className="h-screen w-full overflow-hidden bg-[#F5F5F7]">
          <div ref={horizontalContainerRef} className="flex h-full w-[300vw]">
            <div className="h-panel w-screen h-full flex flex-col justify-center px-12 md:px-32 bg-[#F5F5F7] border-r border-black/5">
              <div className="font-mono text-sm uppercase tracking-widest mb-12 opacity-50">Capability 01</div>
              <h2 className="text-[10vw] md:text-[8vw] font-medium leading-[0.9] tracking-tighter uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>DESIGN</h2>
              <p className="mt-8 text-xl md:text-3xl max-w-2xl opacity-70">We create spaces that breathe, with attention to every detail of material, light, and proportion.</p>
            </div>
            <div className="h-panel w-screen h-full flex flex-col justify-center px-12 md:px-32 bg-[#F0F0F2] border-r border-black/5">
              <div className="font-mono text-sm uppercase tracking-widest mb-12 opacity-50">Capability 02</div>
              <h2 className="text-[10vw] md:text-[8vw] font-medium leading-[0.9] tracking-tighter uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>BUILD</h2>
              <p className="mt-8 text-xl md:text-3xl max-w-2xl opacity-70">From concept to completion, we manage every phase of your project with precision.</p>
            </div>
            <div className="h-panel w-screen h-full flex flex-col justify-center px-12 md:px-32 bg-white">
              <div className="font-mono text-sm uppercase tracking-widest mb-12 opacity-50">Capability 03</div>
              <h2 className="text-[10vw] md:text-[8vw] font-medium leading-[0.9] tracking-tighter uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>TRANSFORM</h2>
              <p className="mt-8 text-xl md:text-3xl max-w-2xl opacity-70">Interiors that evolve with you. Spaces that grow more meaningful over time.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-32 px-6 md:px-20 bg-[#F5F5F7]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <div className="font-mono text-sm uppercase tracking-widest mb-12 border-b border-black/10 pb-4">02 — Find Us</div>
              <div className="space-y-8">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">Address</div>
                  <div className="text-lg md:text-xl">17 Junior HIG, No 6 Locality<br/>Shivaji Nagar, Bhopal<br/>Madhya Pradesh 462011</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">Phone</div>
                  <a href="tel:09993651245" className="text-lg md:text-xl hover:opacity-60 transition-opacity">099936 51245</a>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest opacity-50 mb-2">Hours</div>
                  <div className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm">Mon–Sat 11am–8pm · Sunday Closed</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
              <h3 className="text-4xl md:text-5xl font-medium mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Get in touch</h3>
              <p className="opacity-60 mb-8 font-mono text-sm">We'd love to hear about your project.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors rounded-none" />
                </div>
                <div>
                  <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors rounded-none" />
                </div>
                <div>
                  <textarea placeholder="Tell us about your space..." rows={4} className="w-full bg-transparent border-b border-black/20 py-4 focus:outline-none focus:border-black transition-colors resize-none rounded-none"></textarea>
                </div>
                <button type="submit" className="bg-[#0A0A0A] text-white px-8 py-4 uppercase tracking-widest font-mono text-xs hover:bg-black/80 transition-colors w-full rounded-none">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* Sticky Footer */}
      <footer className="footer-sticky bg-[#050505] text-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-transparent z-10" />
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=60')] bg-cover bg-center opacity-20 grayscale" />
        </div>
        
        <div className="relative z-10 px-6 md:px-12 h-full flex flex-col justify-between py-12 md:py-24">
          <div className="flex items-center gap-3 bg-white/10 w-fit px-4 py-2 rounded-full backdrop-blur-md">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <div className="text-xs font-mono uppercase tracking-widest">Currently accepting new projects</div>
          </div>
          
          <div className="my-auto">
            <a href="mailto:hello@kalavihaan.com" className="group relative inline-block">
              <h2 className="text-[12vw] md:text-[8vw] font-medium tracking-tighter uppercase leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                START A PROJECT
              </h2>
              <div className="h-px bg-white w-0 group-hover:w-full transition-all duration-500 ease-out" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm font-mono opacity-60 pt-12 border-t border-white/20">
            <div className="flex flex-col gap-2">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
            <div>
              17 Junior HIG<br/>
              Shivaji Nagar, Bhopal MP
            </div>
            <div>
              <a href="tel:09993651245" className="hover:text-white transition-colors block">099936 51245</a>
              <a href="mailto:info@kalavihaan.com" className="hover:text-white transition-colors block mt-2">info@kalavihaan.com</a>
            </div>
            <div className="md:text-right">
              © 2025 Kala Vihaan & Associates
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
