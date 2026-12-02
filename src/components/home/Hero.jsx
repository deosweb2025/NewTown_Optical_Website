import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteData } from "../../data/siteData";

import heroAi1 from "../../assets/images/hero_ai_1.jpg";
import heroAi2 from "../../assets/images/hero_ai_2.jpg";
import heroAi3 from "../../assets/images/hero_ai_3.jpg";

const heroImages = [heroAi1, heroAi2, heroAi3];

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        imageRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }
      )
        .fromTo(
          ".hero-text",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.16, ease: "power3.out" },
          "-=0.9"
        )
        .fromTo(
          ".hero-btn",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: "power2.out" },
          "-=0.45"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] md:min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-[#070b14]"
    >
      {/* Background Image with Editorial Vignette - Desktop */}
      <div className="hidden md:block absolute inset-0 z-0 overflow-hidden bg-[#070b14]">
        <div ref={imageRef} className="absolute inset-0 w-full h-full">
          {heroImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${siteData.company.name} hero ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-1000 ease-in-out ${
                index === currentImageIndex
                  ? "opacity-90 scale-100"
                  : "opacity-0 scale-105"
              }`}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/85 to-[#070b14]/25"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-[#070b14]/50"></div>
      </div>

      {/* Subtle Ambient Gold Glow */}
      <div className="absolute top-1/3 left-1/4 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[130px] pointer-events-none z-0"></div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 my-auto py-8 md:py-0">
        <div ref={textRef} className="max-w-2xl text-white">
          <div className="hero-text inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.04] border border-primary-light/25 backdrop-blur-md mb-6 md:mb-8">
            <Sparkles size={13} className="text-primary-light" />
            <span className="uppercase tracking-[0.32em] text-[11px] font-semibold text-primary-light">
              {siteData.company.name} • Kolkata
            </span>
          </div>

          <h1 className="hero-text text-5xl sm:text-6xl md:text-7xl font-script font-semibold leading-[1.06] mb-6 tracking-tight text-white">
            See the world <br className="hidden md:block" />
            <span className="italic font-normal gold-gradient-text">clearly</span>{" "}
            and in{" "}
            <span className="italic font-normal gold-gradient-text">
              timeless style
            </span>
            .
          </h1>

          {/* Mobile Image Card */}
          <div className="md:hidden w-full aspect-[4/3] rounded-3xl overflow-hidden mb-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] relative border border-primary-light/25 p-1.5 bg-white/[0.03] backdrop-blur-md">
            <div className="w-full h-full rounded-[1.25rem] overflow-hidden relative">
              {heroImages.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${siteData.company.name} hero mobile ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/80 via-transparent to-transparent"></div>
              <div className="absolute top-0 left-[-150%] w-[150%] h-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-crystal-shine pointer-events-none"></div>
            </div>
          </div>

          <p className="hero-text text-base md:text-lg text-slate-300/90 mb-10 max-w-xl leading-relaxed font-light">
            {siteData.company.description} Discover handcrafted designer frames
            and precision optics tailored for your comfort and distinction.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch sm:items-center">
            <Link
              to="/gallery"
              className="hero-btn group relative px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-[0.2em] text-[#070b14] bg-gradient-to-r from-[#f0d78c] via-[#e4c171] to-[#b88933] hover:brightness-110 transition-all duration-300 shadow-[0_10px_30px_rgba(228,193,113,0.3)] text-center flex justify-center items-center gap-2.5"
            >
              <span>Explore Collection</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              to="/contact"
              className="hero-btn group px-8 py-4 rounded-full font-medium text-xs uppercase tracking-[0.2em] text-white border border-primary-light/30 bg-white/[0.03] backdrop-blur-md hover:bg-primary-light/10 hover:border-primary-light/60 transition-all duration-300 flex items-center justify-center gap-2 text-center"
            >
              Book Eye Test
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Luxury Craftsmanship Strip */}
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 mt-12 md:mt-0 md:pt-10">
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.2em] uppercase text-slate-400">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light"></span>
              Curated Designer Frames
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light"></span>
              Computerized Eye Testing
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light"></span>
              Newtown, Kolkata
            </span>
          </div>
          <div className="flex items-center gap-2">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                aria-label={`Hero slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex
                    ? "w-7 bg-primary-light"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
