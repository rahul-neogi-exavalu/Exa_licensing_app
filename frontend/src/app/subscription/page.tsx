import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Badge } from "@/components/Badge";
import { PricingCard, PricingTier } from "@/components/PricingCard";
import { getPlans, Plan } from "@/lib/api";

const UNLIMITED_THRESHOLD = 9999;

function formatLimit(value: number): string {
  return value >= UNLIMITED_THRESHOLD ? "Unlimited" : value.toLocaleString();
}

function planToTier(plan: Plan, popular: boolean): PricingTier {
  return {
    name: plan.plan_name,
    description:
      plan.scope === "TENANT"
        ? "Organization-wide plan for your whole tenant."
        : "Per-user plan for individual workspace access.",
    badge: plan.scope === "TENANT" ? "Per organization" : "Per user",
    ctaLabel: "Select plan",
    popular,
    features: [
      `${formatLimit(plan.default_max_data_sources)} data sources`,
      `${formatLimit(plan.default_max_dq_rules)} DQ rules`,
      `${formatLimit(plan.default_max_monitored_tables)} monitored tables`,
    ],
  };
}

export default async function SubscriptionPage() {
  let tiers: PricingTier[] = [];
  let loadError: string | null = null;

  try {
    const plans = await getPlans();
    const middleIndex = Math.floor((plans.length - 1) / 2);
    tiers = plans.map((plan, index) => planToTier(plan, plans.length > 1 && index === middleIndex));
  } catch {
    loadError = "Unable to load subscription plans right now. Please try again shortly.";
  }

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="border-b border-ink-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Logo size="sm" href="/login" />
          <Link
            href="/login"
            className="text-sm font-medium text-ink-500 transition-colors hover:text-brand-600"
          >
            Back to sign in
          </Link>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand-radial opacity-70 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 sm:pt-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center animate-fade-up">
            <Badge variant="brand">Subscription plans</Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl">
              Choose the plan that fits your data journey
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-500 sm:text-lg">
              From first exploration to enterprise-scale reconciliation, Datalytics scales with
              your team. Upgrade or change plans anytime.
            </p>
          </div>

          {loadError ? (
            <div className="mx-auto mt-10 max-w-md rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-600">
              {loadError}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center">
              {tiers.map((tier) => (
                <PricingCard key={tier.name} tier={tier} />
              ))}
            </div>
          )}

          <p className="mt-16 text-center text-sm text-ink-400">
            All plans include core Source Analyzer access. Contact sales for custom pricing.
          </p>
        </div>
      </main>
    </div>
  );
}
