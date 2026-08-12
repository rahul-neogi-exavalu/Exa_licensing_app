interface FeatureListProps {
  features: string[];
  accent?: "brand" | "white";
}

export function FeatureList({ features, accent = "brand" }: FeatureListProps) {
  const isWhite = accent === "white";

  return (
    <ul className="flex flex-col gap-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5 text-sm">
          <span
            className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full ${
              isWhite ? "bg-white/15 text-white" : "bg-brand-50 text-brand-600"
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 13l4 4L19 7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={isWhite ? "text-white/85" : "text-ink-600"}>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
