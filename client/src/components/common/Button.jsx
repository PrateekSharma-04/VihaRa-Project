import { Link } from "react-router-dom";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-brand text-brand hover:bg-brand hover:text-white",
  ghost: "text-brand hover:bg-sand",
  light: "bg-white text-brand hover:bg-sand",
  outlineLight: "border border-white text-white hover:bg-white hover:text-brand",
};

const Button = ({
  children,
  to,
  variant = "primary",
  disabled = false,
  title,
  className = "",
  type = "button",
  ...rest
}) => {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-medium transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${
    disabled ? "pointer-events-none opacity-50" : ""
  } ${className}`;

  // Link button
  if (to && !disabled) {
    return (
      <Link to={to} title={title} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  // Normal or disabled button
  return (
    <button
      type={type}
      disabled={disabled || Boolean(to)}
      title={title}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
