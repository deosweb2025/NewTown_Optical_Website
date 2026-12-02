import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteData } from "../../data/siteData";

gsap.registerPlugin(ScrollTrigger);

const HomeContact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-info > *", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });

      gsap.from(".contact-form", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="py-20 md:py-32 text-white relative overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url(${siteData.images.contactHeader})` }}
    >
      <div className="absolute inset-0 bg-[#070b14]/92 backdrop-blur-[3px] z-0"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/4 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="contact-info">
            <span className="inline-block text-primary-light text-xs font-semibold uppercase tracking-[0.28em] mb-3">
              Visit Our Boutique
            </span>
            <h2 className="text-4xl md:text-5xl font-script font-semibold tracking-wide mb-4 text-white heading-underline heading-underline-left">
              Get in <span className="italic font-normal gold-gradient-text">Touch</span>
            </h2>
            <p className="text-slate-400 mb-10 max-w-md text-base md:text-lg font-light">
              Have questions about our collections or need a precision eye test? Our optometrists are here to assist you.
            </p>
            
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-light/10 border border-primary-light/25 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary-light" size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-white mb-1">Our Location</h4>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                    {siteData.location.address}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-light/10 border border-primary-light/25 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-primary-light" size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-white mb-1">Contact Number</h4>
                  <p className="text-slate-400 text-sm">
                    <a href={`tel:${siteData.contact.phone}`} className="hover:text-primary-light transition-colors block">{siteData.contact.phone}</a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-light/10 border border-primary-light/25 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="text-primary-light" size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-base text-white mb-1">Email Address</h4>
                  <p className="text-slate-400 text-sm">
                    <a href={`mailto:${siteData.contact.email}`} className="hover:text-primary-light transition-colors">{siteData.contact.email}</a>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <Link
                to="/contact"
                className="inline-block border border-primary-light/60 text-primary-light hover:bg-primary-light hover:text-[#070b14] px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
              >
                View Full Contact Page
              </Link>
            </div>
          </div>
          
          <div className="contact-form bg-white/95 backdrop-blur-xl text-secondary p-8 md:p-10 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-primary-light/30">
            <h3 className="text-3xl font-script font-semibold mb-2 text-secondary">Send us a message</h3>
            <p className="text-sm text-muted mb-7">We will get back to you promptly.</p>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-600 mb-2" htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-600 mb-2" htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all text-sm"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-slate-600 mb-2" htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background/60 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all resize-none text-sm"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-[#f0d78c] via-[#e4c171] to-[#b88933] text-[#070b14] text-xs uppercase tracking-[0.2em] font-semibold py-4 rounded-xl hover:brightness-105 transition-all shadow-[0_10px_25px_rgba(184,137,51,0.28)]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;
