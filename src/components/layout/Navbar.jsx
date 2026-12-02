import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { siteData } from "../../data/siteData";
import Logo from "../common/Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isOpen) setIsOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#070b14]/92 backdrop-blur-xl border-b border-primary-light/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] py-2.5"
          : "bg-[#070b14]/80 backdrop-blur-md border-b border-white/10 py-3.5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <Logo dark />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9">
          {siteData.navigation.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative text-xs font-medium uppercase tracking-[0.2em] transition-colors py-1 ${
                  isActive
                    ? "text-primary-light"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-gold-underline"
                    className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-gradient-to-r from-transparent via-primary-light to-transparent"
                  />
                )}
              </Link>
            );
          })}
          <a
            href={`tel:${siteData.contact.phone}`}
            className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] text-[#070b14] bg-gradient-to-r from-[#f0d78c] via-[#e4c171] to-[#b88933] hover:brightness-110 transition-all duration-300 shadow-[0_4px_20px_rgba(228,193,113,0.3)]"
          >
            <Phone size={14} className="transition-transform group-hover:rotate-12" />
            <span>Call Us</span>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary-light p-2 -mr-2 rounded-lg hover:bg-white/5 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full left-0 w-full bg-[#070b14]/98 backdrop-blur-xl shadow-2xl border-t border-primary-light/20 md:hidden"
          >
            <div className="flex flex-col py-5 px-6 gap-1">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-3.5 rounded-xl text-sm uppercase tracking-[0.18em] font-medium transition-colors ${
                    location.pathname === item.path
                      ? "text-primary-light bg-primary/10 border border-primary-light/20"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href={`tel:${siteData.contact.phone}`}
                className="mt-3 flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] text-[#070b14] bg-gradient-to-r from-[#f0d78c] via-[#e4c171] to-[#b88933]"
              >
                <Phone size={15} />
                <span>Call {siteData.contact.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
