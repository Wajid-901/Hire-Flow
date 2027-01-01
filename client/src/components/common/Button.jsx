import { clsx } from "clsx";

const Button = ({ 
  children, 
  variant = "primary", 
  size = "md", 
  className = "", 
  icon: Icon,
  isLoading = false,
  ...props 
}) => {
  const variants = {
    primary: "bg-teal-600 hover:bg-teal-500 text-white shadow-sm shadow-teal-900/30",
    secondary: "bg-[#20232a] hover:bg-[#272a30] border border-[#2a2d35] text-gray-300",
    outline: "border border-[#2a2d35] text-gray-300 hover:bg-[#20232a]",
    ghost: "text-gray-400 hover:text-white hover:bg-[#20232a]",
    danger: "bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400",
    success: "bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading...
        </>
      ) : (
        <>
          {Icon && <Icon className="text-lg" />}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
