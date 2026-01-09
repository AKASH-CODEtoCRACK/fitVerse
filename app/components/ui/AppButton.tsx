import Link from "next/link";
import { ReactNode } from "react";

type AppButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function AppButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: AppButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-medium transition transform hover:scale-105";

  const variants = {
    primary: "bg-[var(--accent)] text-white hover:opacity-90",
    secondary:
      "border border-[var(--card-border)] hover:bg-black/5 dark:hover:bg-white/10",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
