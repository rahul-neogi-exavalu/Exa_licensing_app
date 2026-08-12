"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Badge } from "@/components/Badge";
import { PricingCard, PricingTier } from "@/components/PricingCard";
import { BuyPlanModal, BuyPlanFormValues } from "@/components/BuyPlanModal";
import { ApiError, AuthUser, Plan, Product, createLicense, logoutUser } from "@/lib/api";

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
    ctaLabel: "Buy plan",
    popular,
    features: [
      `${formatLimit(plan.default_max_data_sources)} data sources`,
      `${formatLimit(plan.default_max_dq_rules)} DQ rules`,
      `${formatLimit(plan.default_max_monitored_tables)} monitored tables`,
    ],
  };
}

interface SubscriptionClientProps {
  user: AuthUser;
  tenantName: string;
  plans: Plan[];
  products: Product[];
  loadError: string | null;
}

export function SubscriptionClient({
  user,
  tenantName,
  plans,
  products,
  loadError,
}: SubscriptionClientProps) {
  const router = useRouter();
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.product_id ?? "");
  const [activePlan, setActivePlan] = useState<Plan | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const selectedProduct = products.find((p) => p.product_id === selectedProductId) ?? null;
  const middleIndex = Math.floor((plans.length - 1) / 2);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logoutUser();
    } catch {
      // Session may already be gone server-side; proceed to login regardless.
    } finally {
      router.push("/login");
    }
  };

  const handleBuySubmit = async (values: BuyPlanFormValues) => {
    if (!activePlan || !selectedProduct) return;

    try {
      await createLicense({
        plan_id: activePlan.plan_id,
        product_id: selectedProduct.product_id,
        ...values,
      });
      setActivePlan(null);
      setSuccessMessage(`You're all set — ${activePlan.plan_name} has been activated.`);
    } catch (err) {
      throw new Error(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-ink-50">
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Logo size="sm" href={null} />

          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-ink-500" htmlFor="active-project">
              Active project
            </label>
            <select
              id="active-project"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="h-10 rounded-lg border border-ink-200 bg-white px-3 text-sm font-medium text-ink-900 transition-colors focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
            >
              {products.map((product) => (
                <option key={product.product_id} value={product.product_id}>
                  {product.product_name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold text-ink-900">{user.full_name}</p>
              <p className="text-xs text-ink-400">{tenantName}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="rounded-lg border border-ink-200 px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-600 disabled:opacity-60"
            >
              {isLoggingOut ? "Signing out..." : "Log out"}
            </button>
          </div>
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

          {successMessage && (
            <div className="mx-auto mt-8 max-w-md rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-600">
              {successMessage}
            </div>
          )}

          {loadError ? (
            <div className="mx-auto mt-10 max-w-md rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-600">
              {loadError}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center">
              {plans.map((plan, index) => (
                <PricingCard
                  key={plan.plan_id}
                  tier={planToTier(plan, plans.length > 1 && index === middleIndex)}
                  onSelect={() => setActivePlan(plan)}
                />
              ))}
            </div>
          )}

          <p className="mt-16 text-center text-sm text-ink-400">
            All plans include core Source Analyzer access. Contact sales for custom pricing.
          </p>
        </div>
      </main>

      <BuyPlanModal
        open={activePlan !== null}
        planName={activePlan?.plan_name ?? ""}
        productName={selectedProduct?.product_name ?? ""}
        defaultValues={{
          full_name: user.full_name,
          email: user.email,
          organization_name: tenantName,
        }}
        onClose={() => setActivePlan(null)}
        onSubmit={handleBuySubmit}
      />
    </div>
  );
}
