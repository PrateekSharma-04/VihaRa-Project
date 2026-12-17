const DemoBadge = ({ className = "" }) => {
  return (
    <span
      className={`inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent ${className}`}
    >
      Demo content
    </span>
  );
};

export default DemoBadge;
