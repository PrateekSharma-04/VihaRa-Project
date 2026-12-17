const Container = ({ children, className = "" }) => {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16 xl:px-24 ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
