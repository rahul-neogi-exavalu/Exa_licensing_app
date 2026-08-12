interface BadgeProps {
  children: React.ReactNode;
  variant?: "brand" | "ink" | "outline" | "onDark";
  className?: string;
}

const variantClasses = {
  brand: "bg-brand-50 text-brand-600 border border-brand-100",
  ink: "bg-ink-100 text-ink-600 border border-ink-200",
  outline: "bg-white text-ink-600 border border-ink-200",
  onDark: "bg-white/10 text-white border border-white/20 backdrop-blur-sm",
};

export function Badge({ children, variant = "brand", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
