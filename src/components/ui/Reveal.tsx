import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  index?: number;
  variant?: "entry" | "scroll";
  disabled?: boolean;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style">;

export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  index = 0,
  variant = "scroll",
  disabled = false,
  ...props
}: RevealProps) {
  if (disabled) {
    return (
      <Tag {...props} className={className || undefined}>
        {children}
      </Tag>
    );
  }

  const clampedIndex = Math.min(Math.max(index, 0), 5);
  const style = { "--reveal-index": clampedIndex } as CSSProperties;
  const revealClass = variant === "entry" ? "reveal-entry" : "reveal-scroll";

  return (
    <Tag
      {...props}
      data-reveal={variant}
      className={`${revealClass} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}
