import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "destructive";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled,
  type = "button",
  className = "",
}: ButtonProps) {

  const base =
    "inline-flex items-center justify-center font-medium rounded-md transition duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed text-center cursor-pointer";

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const variants = {
    primary:
      "bg-[#FFCE22] text-[#1F2128] text-[14px] font-normal w-[340px] h-[40px] hover:bg-[#f5c71c]",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 text-[14px] font-normal",
    destructive:
      "bg-red-600 text-white hover:bg-red-700 text-[14px] font-normal",
  };

  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
