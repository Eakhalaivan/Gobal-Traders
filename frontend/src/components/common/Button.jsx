import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const BACK_VARIANTS = {
  glass:
    "border border-white/20 bg-white/10 text-white/95 backdrop-blur-md shadow-sm hover:bg-white hover:text-slate-900 hover:border-white hover:shadow-lg",
  light:
    "border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-900 hover:text-white hover:border-slate-900 hover:shadow-md",
  accent:
    "border border-orange-400/40 bg-orange-500/15 text-orange-200 backdrop-blur-md shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-lg",
};

const BUTTON_VARIANTS = {
  primary:
    "bg-slate-900 text-white border border-slate-900 shadow-sm hover:bg-slate-800 hover:shadow-md",
  accent:
    "bg-blue-600 text-white border border-blue-600 shadow-sm hover:bg-blue-700 hover:shadow-md",
  orange:
    "bg-orange-500 text-white border border-orange-500 shadow-sm hover:bg-orange-600 hover:shadow-md",
  secondary:
    "bg-white text-slate-800 border border-slate-300 shadow-sm hover:bg-slate-50 hover:border-slate-400",
  ghost:
    "bg-transparent text-slate-700 border border-transparent hover:bg-slate-100 hover:text-slate-900",
};

export function BackButton({
  to = "/",
  label = "Back to Home",
  variant = "glass",
  className = "",
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to === -1) {
      navigate(-1);
    } else {
      navigate(to);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`group inline-flex min-h-[42px] items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
        BACK_VARIANTS[variant] || BACK_VARIANTS.glass
      } ${className}`}
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-current/10 transition-transform duration-200 group-hover:-translate-x-0.5">
        <ArrowLeft size={15} aria-hidden="true" />
      </span>
      <span>{label}</span>
    </button>
  );
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const sizes = {
    sm: "min-h-[38px] px-4 py-2 text-xs",
    md: "min-h-[44px] px-5 py-2.5 text-sm",
    lg: "min-h-[48px] px-7 py-3 text-base",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
        BUTTON_VARIANTS[variant] || BUTTON_VARIANTS.primary
      } ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default BackButton;
