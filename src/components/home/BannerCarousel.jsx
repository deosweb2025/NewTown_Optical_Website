import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import banner1 from "../../assets/images/banner_bg_1.jpg";
import banner2 from "../../assets/images/banner_bg_2.jpg";
import banner3 from "../../assets/images/banner_bg_3.jpg";

const banners = [
  {
    id: 1,
    tag: "Signature Offer",
    image: banner1,
    title: "FREE LENS REPLACEMENT",
    subtitle: "Any Frame  |  Any Power  |  Any Reason",
    buttonText: "Find Our Store",
    buttonLink: "/contact",
    footerText: "Just ₹199 Fitting Fee",
    footerSubtext: "Includes Premium Anti-Glare Lenses. Luxury upgrades available.",
  },
  {
    id: 2,
    tag: "Sun Collection",
    image: banner2,
    title: "PREMIUM SUNGLASSES",
    subtitle: "Sculpted silhouettes with 100% UV400 protection",
    buttonText: "Explore Collection",
    buttonLink: "/gallery",
    footerText: "Flat 20% OFF on Top Brands",
    footerSubtext: "Limited season privilege. Terms & conditions apply.",
  },
  {
    id: 3,
    tag: "Digital Wellness",
    image: banner3,
    title: "BLUE LIGHT BLOCKERS",
    subtitle: "Precision clarity crafted to eliminate digital eye strain",
    buttonText: "View Options",
    buttonLink: "/services",
    footerText: "Protect Your Vision Daily",
    footerSubtext: "Ideal for studio, office, and extended screen hours.",
  },
];

const BannerCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const extendedBanners = [...banners, { ...banners[0], id: "clone" }];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev + 1);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (currentSlide === extendedBanners.length - 1) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(0);
      }, 900);

      return () => clearTimeout(timeout);
    }
  }, [currentSlide, extendedBanners.length]);

  const handleIndicatorClick = (index) => {
    setIsTransitioning(true);
    setCurrentSlide(index);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev <= 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % extendedBanners.length);
  };

  return (
    <section className="w-full py-12 md:py-16 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div
          className="relative w-full h-[380px] md:h-[460px] overflow-hidden rounded-[2rem] shadow-[0_25px_60px_-15px_rgba(7,11,20,0.3)] border border-primary-light/25 group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slider Container */}
          <div
            className={`flex w-full h-full ${
              isTransitioning ? "transition-transform duration-900 ease-out" : ""
            }`}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {extendedBanners.map((banner, index) => (
              <div
                key={`${banner.id}-${index}`}
                className="w-full h-full flex-shrink-0 relative"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${banner.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/95 via-[#070b14]/75 to-[#070b14]/20"></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-center px-8 md:px-16 md:w-3/4 lg:w-2/3">
                  <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1 rounded-full bg-primary-light/15 border border-primary-light/30 text-primary-light text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
                    {banner.tag}
                  </span>

                  <h2 className="text-3xl sm:text-4xl md:text-6xl font-script font-semibold mb-3 tracking-wide leading-[1.05] text-white">
                    {banner.title.split(" ").slice(0, 2).join(" ")}{" "}
                    <span className="gold-gradient-text italic font-normal block sm:inline">
                      {banner.title.split(" ").slice(2).join(" ")}
                    </span>
                  </h2>

                  <p className="text-base md:text-lg mb-7 font-light text-slate-300 max-w-xl">
                    {banner.subtitle}
                  </p>

                  <div>
                    <Link
                      to={banner.buttonLink}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-[#f0d78c] via-[#e4c171] to-[#b88933] text-[#070b14] font-semibold px-7 py-3 rounded-full hover:brightness-110 transition-all shadow-[0_8px_25px_rgba(228,193,113,0.3)] text-xs uppercase tracking-[0.18em]"
                    >
                      <span>{banner.buttonText}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10 max-w-md">
                    <p className="text-lg md:text-xl font-script font-semibold text-primary-light tracking-wide">
                      {banner.footerText}
                    </p>
                    <p className="text-xs md:text-sm text-slate-300/80 mt-0.5">
                      {banner.footerSubtext}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nav Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#070b14]/60 border border-primary-light/30 text-primary-light items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-primary-light hover:text-[#070b14] transition-all duration-300 z-20 backdrop-blur-md"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#070b14]/60 border border-primary-light/30 text-primary-light items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-primary-light hover:text-[#070b14] transition-all duration-300 z-20 backdrop-blur-md"
          >
            <ChevronRight size={18} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2.5 z-20">
            {banners.map((_, index) => {
              const isActive =
                currentSlide === index ||
                (currentSlide === extendedBanners.length - 1 && index === 0);

              return (
                <button
                  key={index}
                  onClick={() => handleIndicatorClick(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-primary-light w-8"
                      : "bg-white/40 w-2 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerCarousel;
