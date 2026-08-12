import { Logo } from "./Logo";
import { Badge } from "./Badge";
import { FeatureList } from "./FeatureList";

interface AuthLayoutProps {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
}

export function AuthLayout({ children, eyebrow, title, description, features }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-ink-50">
      {/* Branding panel */}
      <div className="relative hidden w-full max-w-xl flex-col justify-between overflow-hidden bg-brand-gradient px-12 py-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 animate-float rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 animate-float-slow rounded-full bg-black/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 -top-16 flex items-end gap-3 opacity-[0.07]"
          aria-hidden="true"
        >
          <span className="h-14 w-12 rounded-lg bg-white" />
          <span className="h-24 w-12 rounded-lg bg-white" />
          <span className="h-36 w-12 rounded-lg bg-white" />
          <span className="h-44 w-12 rounded-lg bg-white" />
        </div>

        <div className="relative z-10">
          <Logo href={null} onDark size="md" />
        </div>

        <div className="relative z-10 flex flex-col gap-6 animate-fade-up">
          <Badge variant="onDark">{eyebrow}</Badge>
          <h1 className="text-4xl font-bold leading-tight tracking-tight">{title}</h1>
          <p className="max-w-sm text-base leading-relaxed text-white/80">{description}</p>
          <div className="mt-2">
            <FeatureList features={features} accent="white" />
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} Exavalu. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-1 flex-col items-center justify-center px-6 py-12 sm:px-10">
        <div className="mb-8 flex w-full max-w-md justify-center lg:hidden">
          <Logo size="sm" />
        </div>
        <div className="w-full max-w-md animate-fade-up">{children}</div>
      </div>
    </div>
  );
}
