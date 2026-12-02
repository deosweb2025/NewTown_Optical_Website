const Logo = ({ className = "", dark = false }) => {
  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div className="relative flex items-center justify-center w-11 h-11 rounded-xl overflow-hidden ring-1 ring-primary-light/30 group-hover:ring-primary-light/70 transition-all duration-500 group-hover:scale-105 shadow-[0_4px_16px_rgba(184,137,51,0.2)]">
        <img
          src="/logo.svg"
          alt="Newtown Optical Logo"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col">
        <span
          className={`text-2xl md:text-[1.7rem] font-script font-semibold tracking-wide leading-none ${
            dark ? "text-white" : "text-secondary"
          }`}
        >
          Newtown
        </span>
        <span
          className={`text-[0.6rem] md:text-[0.68rem] font-semibold tracking-[0.38em] uppercase leading-none mt-1.5 ${
            dark ? "text-primary-light" : "text-primary"
          }`}
        >
          Optical
        </span>
      </div>
    </div>
  );
};

export default Logo;
