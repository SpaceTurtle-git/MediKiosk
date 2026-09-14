import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "lg";
}

const base =
  "touch-target inline-flex items-center justify-center gap-2 rounded-2xl border-2 font-bold transition-all duration-150 active:translate-y-0.5 disabled:opacity-45 disabled:cursor-not-allowed";

const variants: Record<string, string> = {
  primary: "border-cyan-300 bg-cyan-200 text-sky-900 shadow-[0_5px_0_#0879b8] hover:bg-cyan-100 active:shadow-[0_2px_0_#0879b8]",
  secondary: "border-white/70 bg-white/90 text-sky-800 shadow-[0_5px_0_rgba(7,71,115,.35)] hover:bg-white active:shadow-[0_2px_0_rgba(7,71,115,.35)]",
  ghost: "border-white/40 bg-white/10 text-white shadow-none hover:bg-white/20",
  danger: "border-red-200 bg-red-100 text-red-800 shadow-[0_5px_0_#a63d2b] hover:bg-red-50 active:shadow-[0_2px_0_#a63d2b]",
};

const sizes: Record<string, string> = {
  md: "min-h-[58px] px-7 py-3 text-base",
  lg: "min-h-[72px] px-9 py-4 text-lg sm:text-xl",
};

export default function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  return <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}
