import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eye, Glasses, ZoomIn, Wrench, Sun, Activity, ShieldCheck, HeartPulse } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { siteData } from "../../data/siteData";
import bgImage from "../../assets/images/hero_ai_2.jpg";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  eye: Eye,
  glasses: Glasses,
  lens: ZoomIn,
  tool: Wrench,
  sun: Sun,
  activity: Activity,
  shield: ShieldCheck,
  heart: HeartPulse,
};

const FeaturedServices = ({ limit = 4, hideViewAll = false, withBackground = true }) => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  // Reset refs on every render to prevent stagger bugs during hot-reloads
  cardsRef.current = [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          clearProps: "transform,scale"
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className={`py-20 md:py-32 relative ${withBackground ? 'bg-fixed bg-cover bg-center' : 'bg-gradient-to-br from-background via-surface to-background'}`}
      style={withBackground ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      {withBackground && <div className="absolute inset-0 bg-[#070b14]/88 backdrop-blur-[3px]"></div>}
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 gap-6">
          <SectionHeading 
            subtitle="Our Expertise"
            title={<span className={`font-script font-semibold tracking-wide ${withBackground ? 'text-white' : 'text-secondary'}`}>Premium <span className={withBackground ? "italic font-normal gold-gradient-text" : "italic font-normal text-primary"}>Eye Care</span> Services</span>}
            className={`mb-0 md:mb-0 ${withBackground ? '[&>div>span]:text-primary-light' : ''}`}
            centered={true}
          />
          {!hideViewAll && (
            <Link
              to="/services"
              className="inline-block border border-primary-light/60 text-primary-light hover:bg-primary-light hover:text-[#070b14] px-7 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
            >
              View All Services
            </Link>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {siteData.services.slice(0, limit || siteData.services.length).map((service, index) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <div 
                key={service.id}
                ref={el => {
                  if (el) cardsRef.current[index] = el;
                }}
              >
                <div className="premium-card relative bg-white p-8 rounded-2xl shadow-sm group overflow-hidden h-full">
                  {/* Subtle background glow effect on hover */}
                  <div className="absolute -right-12 -top-12 w-40 h-40 bg-primary-light/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                  <div className="relative z-10 flex items-center justify-between mb-8">
                    <div className="w-14 h-14 bg-[#070b14] text-primary-light rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-md border border-primary-light/30">
                      {IconComponent && <IconComponent size={26} strokeWidth={1.5} />}
                    </div>
                    <span className="text-xs font-semibold tracking-[0.25em] text-primary/40 group-hover:text-primary transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  
                  <h3 className="relative z-10 text-xl font-script font-semibold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="relative z-10 text-sm text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        {!hideViewAll && (
          <div className="mt-10 text-center md:hidden">
            <Link
              to="/services"
              className="inline-block border border-primary-light/60 text-primary-light hover:bg-primary-light hover:text-[#070b14] px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all"
            >
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedServices;
