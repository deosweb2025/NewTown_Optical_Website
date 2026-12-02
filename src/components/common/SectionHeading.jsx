const SectionHeading = ({ title, subtitle, centered = false, className = "" }) => {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      {subtitle && (
        <div className={`inline-flex items-center gap-3 mb-3 ${centered ? "justify-center" : ""}`}>
          <span className="h-[1px] w-6 bg-primary-light/70"></span>
          <span className="text-primary font-semibold tracking-[0.28em] uppercase text-xs">
            {subtitle}
          </span>
          {centered && <span className="h-[1px] w-6 bg-primary-light/70"></span>}
        </div>
      )}
      <div>
        <h2
          className={`text-3xl md:text-5xl font-script font-semibold text-secondary heading-underline ${
            centered ? "inline-block" : "heading-underline-left"
          }`}
        >
          {title}
        </h2>
      </div>
    </div>
  );
};

export default SectionHeading;
