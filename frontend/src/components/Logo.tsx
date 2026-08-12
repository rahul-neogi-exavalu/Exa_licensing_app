import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  href?: string | null;
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
}

const sizes = {
  sm: { width: 120, height: 28 },
  md: { width: 152, height: 36 },
  lg: { width: 196, height: 46 },
};

export function Logo({ className = "", href = "/login", size = "md", onDark = false }: LogoProps) {
  const { width, height } = sizes[size];

  const img = (
    <Image
      src="/logo-exa.png"
      alt="Exavalu"
      width={width}
      height={height}
      priority
      className={`h-auto w-auto object-contain ${className}`}
      style={{ maxWidth: width, maxHeight: height }}
    />
  );

  const image = onDark ? (
    <span className="inline-flex items-center rounded-xl bg-white/95 px-4 py-2.5 shadow-soft">
      {img}
    </span>
  ) : (
    img
  );

  if (!href) return image;

  return (
    <Link href={href} className="inline-flex items-center" aria-label="Exavalu home">
      {image}
    </Link>
  );
}
