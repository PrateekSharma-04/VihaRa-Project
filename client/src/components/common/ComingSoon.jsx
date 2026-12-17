const ComingSoon = ({ children, className = "" }) => {
  return (
    <span
      aria-disabled="true"
      title="Coming soon"
      className={`cursor-not-allowed opacity-60 ${className}`}
    >
      {children}
    </span>
  );
};

export default ComingSoon;
