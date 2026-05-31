import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { Menu, ChevronDown, Box } from "lucide-react";
import { Link } from "wouter";

gsap.registerPlugin(ScrollTrigger);

const TRAIL_IMAGES = [
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/820a6b98-1866-428e-8ec7-a7b50fbb1095_3840w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/97c65e8c-b22b-4453-854a-d8fcd8c0189d_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1e51b786-c9d3-46ed-9b4f-4120dffdfffb_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4a82ca5b-ffa7-4e34-81d1-7b20a0bbd06d_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b06aa955-b6b1-4e6f-b981-73a9b99d4089_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/47fe88db-5cb4-420e-a432-93e70710424e_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/accbf142-6114-4514-998a-cc7f14a62c91_1600w.jpg',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6dd84541-a76d-49cb-bf81-43adff44a39a_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/086cf2b0-6c11-4854-be3e-89d7f32408a1_1600w.webp',
  'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/820a6b98-1866-428e-8ec7-a7b50fbb1095_3840w.webp',
];

const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;
const getMousePos = (e: MouseEvent) => {
  return { x: e.clientX, y: e.clientY };
};
const distance = (x1: number, y1: number, x2: number, y2: number) => {
  const a = x1 - x2;
  const b = y1 - y2;
  return Math.hypot(a, b);
};

export default function Home() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const manifestoTriggerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const horizontalWrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // Loader Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        if (loaderRef.current) loaderRef.current.style.display = 'none';
      }
    });

    if (counterRef.current) {
      tl.fromTo(counterRef.current, { y: '100%' }, { y: '0%', duration: 1, ease: 'power4.out' });
    }
    if (progressRef.current) {
      tl.fromTo(progressRef.current, { width: '0%' }, { width: '100%', duration: 1.2, ease: 'expo.inOut' }, "<0.2");
    }
    if (counterRef.current) {
      tl.to(counterRef.current, { y: '-100%', duration: 0.8, ease: 'power4.in' }, 1.5);
    }
    if (loaderRef.current) {
      tl.fromTo(loaderRef.current, { clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, 1.8);
    }

    // Hero Image Trail & Cursor
    let mousePos = { x: 0, y: 0 };
    let lastMousePos = { x: 0, y: 0 };
    let cacheMousePos = { x: 0, y: 0 };
    let zIndexVal = 1;
    let imgPosition = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos = getMousePos(e);
      gsap.to(cursorRef.current, { x: mousePos.x, y: mousePos.y, duration: 0.1, ease: 'power2.out' });

      if (distance(mousePos.x, mousePos.y, lastMousePos.x, lastMousePos.y) > 80) {
        showNextImage();
        lastMousePos = mousePos;
      }
    };

    const showNextImage = () => {
      const img = imagesRef.current[imgPosition];
      if (!img) return;
      
      const inner = img.querySelector('.content__img-inner');
      
      gsap.killTweensOf(img);
      if (inner) gsap.killTweensOf(inner);

      img.style.zIndex = (zIndexVal++).toString();
      
      const rect = img.getBoundingClientRect();
      gsap.set(img, {
        x: mousePos.x - rect.width / 2,
        y: mousePos.y - rect.height / 2,
        opacity: 1,
        scale: 0.2
      });

      if (inner) {
        gsap.set(inner, { scale: 2 });
      }

      const animTl = gsap.timeline();
      animTl.to(img, { scale: 1, duration: 1, ease: 'expo.out' })
            .to(inner, { scale: 1, duration: 1, ease: 'expo.out' }, 0)
            .to(img, { opacity: 0, scale: 0.2, duration: 1, ease: 'power2.out' }, 0.5);

      imgPosition = imgPosition < TRAIL_IMAGES.length - 1 ? imgPosition + 1 : 0;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Manifesto Word Reveal
    if (manifestoTriggerRef.current) {
      gsap.to('.scrub-word', {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: manifestoTriggerRef.current,
          start: 'top 80%',
          end: 'bottom 40%',
          scrub: true,
        }
      });
    }

    // Works Stack
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const isLast = index === cardsRef.current.length - 1;
      if (!isLast) {
        gsap.to(card.querySelector('.card-inner'), {
          scale: 0.92,
          rotation: -1,
          opacity: 0.5,
          filter: 'blur(4px)',
          ease: 'none',
          scrollTrigger: {
            trigger: cardsRef.current[index + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          }
        });
      }
    });

    // Horizontal Scroll
    if (horizontalSectionRef.current && horizontalWrapRef.current) {
      const getScrollAmount = () => {
        let wrapWidth = horizontalWrapRef.current?.scrollWidth || 0;
        return -(wrapWidth - window.innerWidth);
      };

      const tween = gsap.to(horizontalWrapRef.current, {
        x: getScrollAmount,
        ease: "none"
      });

      ScrollTrigger.create({
        trigger: horizontalSectionRef.current,
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true
      });
    }

    // Parallax Grid
    gsap.utils.toArray('.parallax-col').forEach((col: any, i) => {
      const speed = i === 0 ? -30 : i === 1 ? -60 : -20;
      gsap.fromTo(col, { y: 0 }, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: col.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Awards Fade
    gsap.utils.toArray('.award-item').forEach((item: any) => {
      gsap.fromTo(item, 
        { y: 40, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          }
        }
      );
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const manifestoText = "Architecture is not about filling space. It is about creating the void that remains. We excavate the atmosphere to reveal the essential silence of a place.";

  return (
    <>
      <div className="noise-overlay"></div>
      
      {/* Loader */}
      <div ref={loaderRef} className="fixed inset-0 z-[9999] bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden">
        <div className="overflow-hidden h-24 md:h-32 mb-8">
          <div ref={counterRef} className="text-white text-8xl md:text-9xl font-medium tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            100
          </div>
        </div>
        <div className="w-64 h-[1px] bg-white/20">
          <div ref={progressRef} className="h-full bg-white w-0"></div>
        </div>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 md:py-8 flex justify-between items-center mix-blend-exclusion text-white pointer-events-none">
        <div className="text-lg font-medium tracking-tighter pointer-events-auto" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>OBLIQUE</div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest opacity-80 pointer-events-auto">
          <a href="#" className="hover:opacity-100 transition-opacity">Work</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Studio</a>
          <a href="#" className="hover:opacity-100 transition-opacity">News</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
        </div>
        <div className="md:hidden pointer-events-auto">
          <Menu className="w-6 h-6" />
        </div>
      </nav>

      {/* Cursor Dot */}
      <div ref={cursorRef} className="cursor-dot"></div>

      <div className="wrapper">
        {/* Hero */}
        <section ref={heroRef} className="relative h-screen w-full bg-[#F5F5F7] overflow-hidden" style={{ cursor: 'none' }}>
          {/* Images for Trail */}
          {TRAIL_IMAGES.map((src, i) => (
            <div key={i} ref={el => imagesRef.current[i] = el} className="content__img">
              <div className="content__img-inner" style={{ backgroundImage: `url(${src})` }}></div>
            </div>
          ))}

          {/* Hero Overlay */}
          <div className="absolute inset-0 pointer-events-none mix-blend-difference text-white z-30 p-6 md:p-12 flex flex-col justify-between">
            <div className="text-xs uppercase tracking-widest opacity-60 text-center mt-20">Move your cursor</div>
            <div>
              <h1 className="text-[15vw] leading-[0.8] tracking-[-0.06em] font-medium mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                OBLIQUE
              </h1>
              <div className="flex justify-between items-end">
                <p className="text-lg md:text-xl max-w-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Spatial design studio focused on void, light, and silence.
                </p>
                <ChevronDown className="w-8 h-8 animate-bounce" />
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section ref={manifestoTriggerRef} className="pt-32 pb-32 px-6 md:px-12 bg-[#F5F5F7]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4 border-t border-black/10 pt-4">
              <div className="text-xs uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>01 — Manifesto</div>
            </div>
            <div className="md:col-span-8">
              <p className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.05] tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {manifestoText.split(' ').map((word, i) => (
                  <span key={i} className="scrub-word inline-block mr-[0.3em]">{word}</span>
                ))}
              </p>
            </div>
          </div>
        </section>

        {/* Works Stack */}
        <section className="py-24 px-6 md:px-12 bg-[#F5F5F7]">
          <div className="flex justify-between items-end mb-24">
            <h2 className="text-5xl md:text-7xl tracking-tighter font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>RECENT ARTIFACTS</h2>
            <button className="text-sm uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity hidden md:block" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              View Archive
            </button>
          </div>

          <div className="relative">
            {[
              { title: "VOID RESIDENCE", loc: "Kyoto, Japan", desc: "A minimalist concrete residence composed entirely of shadows and planes.", tags: "Residential, 2023", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/97c65e8c-b22b-4453-854a-d8fcd8c0189d_1600w.webp" },
              { title: "AETHER GALLERY", loc: "Berlin, Germany", desc: "An exhibition space that disappears into the fog.", tags: "Public, 2024", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1e51b786-c9d3-46ed-9b4f-4120dffdfffb_1600w.webp" },
              { title: "ECHO TOWER", loc: "Seattle, USA", desc: "A monolithic structure reflecting the constant rain.", tags: "Concept, 2025", img: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4a82ca5b-ffa7-4e34-81d1-7b20a0bbd06d_1600w.webp" }
            ].map((work, i) => (
              <div key={i} ref={el => cardsRef.current[i] = el} className="card-item w-full">
                <div className="card-inner w-full h-full bg-white rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.05)] flex flex-col md:flex-row">
                  <div className="w-full md:w-1/3 p-8 md:p-12 flex flex-col justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest opacity-50 mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>0{i+1}</div>
                      <h3 className="text-3xl md:text-5xl tracking-tighter mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{work.title}</h3>
                      <div className="text-sm opacity-60 mb-6">{work.loc}</div>
                      <p className="text-lg leading-relaxed">{work.desc}</p>
                    </div>
                    <div className="text-xs uppercase tracking-widest opacity-50 pt-8 border-t border-black/5 mt-auto" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {work.tags}
                    </div>
                  </div>
                  <div className="w-full md:w-2/3 h-full">
                    <img src={work.img} alt={work.title} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Horizontal Scroll */}
        <section ref={horizontalSectionRef} className="h-screen w-full overflow-hidden bg-[#F5F5F7]">
          <div ref={horizontalWrapRef} className="flex h-full w-[300vw]">
            {[
              { id: "01", title: "STRATEGY", desc: "Defining the problem before shaping the solution.", bg: "#F5F5F7" },
              { id: "02", title: "SPACE", desc: "Physical environments that breathe.", bg: "#F0F0F2" },
              { id: "03", title: "DIGITAL", desc: "Translating physical sensibilities into screens.", bg: "#FFFFFF" }
            ].map((panel, i) => (
              <div key={i} className="w-[100vw] h-full flex flex-col justify-center px-12 md:px-24 shrink-0" style={{ backgroundColor: panel.bg }}>
                <div className="text-xs uppercase tracking-widest opacity-50 mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{panel.id} — Capability</div>
                <h2 className="text-6xl md:text-8xl tracking-tighter mb-8 font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{panel.title}</h2>
                <p className="text-2xl md:text-4xl max-w-2xl text-black/60">{panel.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Parallax Grid */}
        <section className="py-32 px-6 md:px-12 bg-[#F5F5F7] overflow-hidden">
          <div className="flex justify-between items-end mb-24">
            <h2 className="text-5xl md:text-7xl tracking-tighter font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>STUDIO ATMOSPHERE</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {/* Col 1 */}
            <div className="parallax-col flex flex-col gap-8 pt-20">
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b06aa955-b6b1-4e6f-b981-73a9b99d4089_1600w.webp" className="w-full aspect-[3/4] object-cover rounded-xl grayscale opacity-90" alt="" />
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/47fe88db-5cb4-420e-a432-93e70710424e_1600w.webp" className="w-full aspect-[4/5] object-cover rounded-xl grayscale opacity-90" alt="" />
              <div className="bg-white p-8 rounded-xl aspect-square flex flex-col justify-between">
                <div className="text-6xl tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Aa</div>
                <div className="text-sm uppercase tracking-widest opacity-50" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Space Grotesk</div>
              </div>
            </div>

            {/* Col 2 */}
            <div className="parallax-col flex flex-col gap-8">
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/accbf142-6114-4514-998a-cc7f14a62c91_1600w.jpg" className="w-full aspect-[3/4] object-cover rounded-xl grayscale opacity-90" alt="" />
              <div className="bg-[#0A0A0A] text-white p-8 rounded-xl aspect-square flex items-center justify-center text-center">
                <p className="text-3xl font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>"Form follows fiction."</p>
              </div>
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6dd84541-a76d-49cb-bf81-43adff44a39a_1600w.webp" className="w-full aspect-[4/3] object-cover rounded-xl grayscale opacity-90" alt="" />
            </div>

            {/* Col 3 */}
            <div className="parallax-col hidden lg:flex flex-col gap-8 pt-40">
              <div className="bg-[#E5E5E7] p-8 rounded-xl aspect-square flex items-center justify-center">
                <Box className="w-32 h-32 stroke-[0.5] text-black/20" />
              </div>
              <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/086cf2b0-6c11-4854-be3e-89d7f32408a1_1600w.webp" className="w-full aspect-[4/5] object-cover rounded-xl grayscale opacity-90" alt="" />
            </div>
          </div>
        </section>

        {/* Awards */}
        <section className="py-48 px-6 md:px-12 bg-[#0A0A0A] text-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <h2 className="text-5xl md:text-7xl tracking-tighter font-medium leading-[0.9]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                SELECTED<br />AWARDS
              </h2>
            </div>
            <div className="md:col-span-7 flex flex-col">
              {[
                { name: "Pritzker Emerging", year: "2024" },
                { name: "Dezeen Awards / Gold", year: "2023" },
                { name: "Mies van der Rohe", year: "2023" },
                { name: "AIA Honor Award", year: "2022" }
              ].map((award, i) => (
                <div key={i} className="award-item group flex justify-between items-end py-6 border-b border-white/10 hover:border-white/40 transition-colors cursor-pointer">
                  <div className="text-2xl md:text-4xl text-white/60 group-hover:text-white transition-all duration-500 group-hover:pl-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{award.name}</div>
                  <div className="text-sm opacity-40 group-hover:opacity-100 transition-opacity" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{award.year}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Quote */}
        <section className="py-32 md:py-48 px-6 text-center relative overflow-hidden bg-[#F5F5F7]">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, #000 39px, #000 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, #000 39px, #000 40px)' }}></div>
          <h2 className="text-4xl md:text-6xl lg:text-8xl tracking-tight font-medium mb-8 relative z-10" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Silence is the <em className="text-black/30 not-italic">loudest sound.</em>
          </h2>
          <p className="text-xl md:text-2xl text-black/60 max-w-2xl mx-auto relative z-10" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            We reduce until only the truth remains.
          </p>
        </section>
      </div>

      {/* Footer Sticky */}
      <footer className="footer-sticky bg-[#050505] text-white">
        <div className="absolute inset-0 z-0">
          <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" className="w-full h-full object-cover grayscale opacity-20" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col justify-between px-6 md:px-12 py-12">
          <div className="flex justify-end pt-12">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Accepting new commissions</span>
            </div>
          </div>
          
          <div className="text-center mt-auto mb-20">
            <a href="#" className="group relative inline-block text-[10vw] leading-none tracking-tighter font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              START PROJECT
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs uppercase tracking-widest opacity-60 border-t border-white/10 pt-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <div>
              <div className="mb-4 text-white/40">Socials</div>
              <div className="flex flex-col gap-2">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
            <div>
              <div className="mb-4 text-white/40">Office</div>
              <div className="flex flex-col gap-2">
                <p>1280 Void Ave</p>
                <p>New York, NY</p>
                <p>10001</p>
              </div>
            </div>
            <div>
              <div className="mb-4 text-white/40">Contact</div>
              <div className="flex flex-col gap-2">
                <a href="#" className="hover:text-white transition-colors">studio@oblique.com</a>
                <a href="#" className="hover:text-white transition-colors">+1 212 555 0199</a>
              </div>
            </div>
            <div className="flex items-end justify-start md:justify-end">
              © 2025 OBLIQUE
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
