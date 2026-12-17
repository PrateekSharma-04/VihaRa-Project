const SectionTitle = ({ eyebrow, title, subtitle, align = "center", as = "h2" }) => {
  const Heading = as;
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {/* Eyebrow */}
      {eyebrow && (
        <span className="mb-4 inline-block rounded-full bg-sand px-4 py-2 text-xs uppercase tracking-widest text-brand">
          {eyebrow}
        </span>
      )}

      {/* Title */}
      <Heading className="font-serif text-4xl leading-tight text-brand md:text-5xl">
        {title}
      </Heading>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-gray-600">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionTitle;
