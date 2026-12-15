import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-border bg-surface p-7 shadow-card transition duration-300 motion-safe:hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}
