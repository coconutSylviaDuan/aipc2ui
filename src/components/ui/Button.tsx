import React from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "icon" | "emphasis";

interface ButtonProps {
  variant?: ButtonVariant;
  loading?: boolean;
  success?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:opacity-90 active:opacity-80",
  secondary: "border border-outline-variant bg-white text-on-surface hover:bg-surface-container",
  danger: "border border-red-500 text-red-500 hover:bg-red-50",
  icon: "p-2 text-on-surface-variant hover:text-primary",
  emphasis: "bg-secondary text-white hover:opacity-80",
};

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  loading = false,
  success = false,
  disabled = false,
  onClick,
  children,
  className = "",
}) => {
  const baseStyle = "text-[12px] font-bold flex items-center justify-center gap-2 transition-all active:scale-95 duration-150";
  const sizeStyle = variant === "icon" ? "" : "px-4 py-2";

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading || success}
      className={`${baseStyle} ${sizeStyle} ${variantStyles[variant]} ${className} ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      {loading ? (
        <>
          <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></div>
          <span>正在验证...</span>
        </>
      ) : success ? (
        <>
          <span className="material-symbols-outlined">check_circle</span>
          <span>验证成功</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
