import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-surface hover:bg-accent/90",
  secondary: "border border-border text-text hover:bg-surface-muted",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  ...props
}: ButtonProps) {
  const externalProps = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`.trim()} {...externalProps} {...props}>
      {children}
    </a>
  );
}
