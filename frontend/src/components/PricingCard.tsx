import { Button } from "./Button";
import { FeatureList } from "./FeatureList";
import { Badge } from "./Badge";

export interface PricingTier {
  name: string;
  description: string;
  badge?: string;
  price?: string;
  period?: string;
  features: string[];
  ctaLabel: string;
  popular?: boolean;
  current?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
  onSelect?: () => void;
}

export function PricingCard({ tier, onSelect }: PricingCardProps) {
  const { name, description, badge, price, period, features, ctaLabel, popular, current } = tier;

  if (popular) {
    return (
      <div className="relative flex flex-col rounded-xl2 bg-brand-gradient p-[1.5px] shadow-glow transition-transform duration-300 hover:-translate-y-1.5 lg:-translate-y-3">
        <div className="flex h-full flex-col rounded-[calc(1.25rem-1.5px)] bg-ink-900 p-8 text-white">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <Badge variant="brand" className="border-none bg-brand-500 text-white shadow-soft">
              Most popular
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-white">{name}</h3>
            {current && (
              <Badge variant="onDark" className="text-[0.65rem]">
                Current plan
              </Badge>
            )}
          </div>
          {badge && <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-200">{badge}</p>}
          <p className="mt-3 text-sm leading-relaxed text-white/60">{description}</p>

          {price && (
            <div className="mt-6 flex items-end gap-1.5">
              <span className="text-4xl font-bold tracking-tight text-white">{price}</span>
              {period && <span className="pb-1 text-sm text-white/50">{period}</span>}
            </div>
          )}

          <Button
            type="button"
            variant="primary"
            fullWidth
            className={price ? "mt-6" : "mt-8"}
            onClick={onSelect}
            disabled={current}
          >
            {ctaLabel}
          </Button>

          <div className="mt-8 border-t border-white/10 pt-6">
            <FeatureList features={features} accent="white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-xl2 border border-ink-200 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-brand-200">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-ink-900">{name}</h3>
        {current && <Badge variant="brand" className="text-[0.65rem]">Current plan</Badge>}
      </div>
      {badge && <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-500">{badge}</p>}
      <p className="mt-3 text-sm leading-relaxed text-ink-500">{description}</p>

      {price && (
        <div className="mt-6 flex items-end gap-1.5">
          <span className="text-4xl font-bold tracking-tight text-ink-900">{price}</span>
          {period && <span className="pb-1 text-sm text-ink-400">{period}</span>}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        fullWidth
        className={price ? "mt-6" : "mt-8"}
        onClick={onSelect}
        disabled={current}
      >
        {ctaLabel}
      </Button>

      <div className="mt-8 border-t border-ink-100 pt-6">
        <FeatureList features={features} accent="brand" />
      </div>
    </div>
  );
}
