"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Badge } from "@/components/Badge";
import { PricingCard, PricingTier } from "@/components/PricingCard";
import { BuyPlanModal, BuyPlanFormValues } from "@/components/BuyPlanModal";
import { UpgradePlanModal } from "@/components/UpgradePlanModal";
import {
  ApiError,
  AuthUser,
  License,
  Plan,
  Product,
  createLicense,
  logoutUser,
  upgradeLicense,
} from "@/lib/api";

const UNLIMITED_THRESHOLD = 9999;

function formatLimit(value: number): string {
  return value >= UNLIMITED_THRESHOLD ? "Unlimited" : value.toLocaleString();
}

function planToTier(plan: Plan, popular: boolean, isCurrent: boolean, hasExisting: boolean): PricingTier {
  return {
    name: plan.plan_name,
    description:
      plan.scope === "TENANT"
        ? "Organization-wide plan for your whole tenant."
        : "Per-user plan for individual workspace access.",
    badge: plan.scope === "TENANT" ? "Per organization" : "Per user",
    ctaLabel: isCurrent ? "Current plan" : hasExisting ? "Upgrade plan" : "Contact sales team",
    popular,
    current: isCurrent,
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
  licenses: License[];
  loadError: string | null;
}

export function SubscriptionClient({
  user,
  tenantName,
  plans,
  products,
  licenses: initialLicenses,
  loadError,
}: SubscriptionClientProps) {
  const router = useRouter();
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.product_id ?? "");
  const [licenses, setLicenses] = useState(initialLicenses);
  const [buyPlan, setBuyPlan] = useState<Plan | null>(null);
  const [upgradePlan, setUpgradePlan] = useState<Plan | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const selectedProduct = products.find((p) => p.product_id === selectedProductId) ?? null;
  const middleIndex = Math.floor((plans.length - 1) / 2);
  const currentLicense =
    licenses.find((l) => l.product_id === selectedProductId && l.is_active) ?? null;
  const currentPlan = currentLicense ? plans.find((p) => p.plan_id === currentLicense.plan_id) ?? null : null;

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

  const handlePlanSelect = (plan: Plan) => {
    if (currentLicense) {
      setUpgradePlan(plan);
    } else {
      setBuyPlan(plan);
    }
  };

  const handleBuySubmit = async (values: BuyPlanFormValues) => {
    if (!buyPlan || !selectedProduct) return;

    try {
      const response = await createLicense({
        plan_id: buyPlan.plan_id,
        product_id: selectedProduct.product_id,
        ...values,
      });
      setLicenses((prev) => [...prev, response.license]);
      setBuyPlan(null);
      setSuccessMessage("Email sent — our sales team will reach out shortly.");
    } catch (err) {
      throw new Error(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const handleUpgradeConfirm = async () => {
    if (!upgradePlan || !currentLicense) return;

    try {
      const response = await upgradeLicense({
        existing_license_key: currentLicense.license_key,
        new_plan_id: upgradePlan.plan_id,
      });
      setLicenses((prev) => [
        ...prev.filter((l) => l.license_id !== currentLicense.license_id),
        response.license,
      ]);
      setUpgradePlan(null);
      setSuccessMessage(`Plan upgraded to ${upgradePlan.plan_name}.`);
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
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-600">
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {successMessage}
            </div>
          )}

          {loadError ? (
            <div className="mx-auto mt-10 max-w-md rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-center text-sm font-medium text-brand-600">
              {loadError}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-center">
              {plans.map((plan, index) => {
                const isCurrent = currentLicense?.plan_id === plan.plan_id;
                return (
                  <PricingCard
                    key={plan.plan_id}
                    tier={planToTier(
                      plan,
                      plans.length > 1 && index === middleIndex,
                      isCurrent,
                      currentLicense !== null
                    )}
                    onSelect={() => handlePlanSelect(plan)}
                  />
                );
              })}
            </div>
          )}

          <p className="mt-16 text-center text-sm text-ink-400">
            All plans include core DQ Validator access. Contact sales for custom pricing.
          </p>
        </div>
      </main>

      <BuyPlanModal
        open={buyPlan !== null}
        planName={buyPlan?.plan_name ?? ""}
        productName={selectedProduct?.product_name ?? ""}
        defaultValues={{
          full_name: user.full_name,
          email: user.email,
          organization_name: tenantName,
        }}
        onClose={() => setBuyPlan(null)}
        onSubmit={handleBuySubmit}
      />

      <UpgradePlanModal
        open={upgradePlan !== null}
        currentPlanName={currentPlan?.plan_name ?? "your current plan"}
        newPlanName={upgradePlan?.plan_name ?? ""}
        productName={selectedProduct?.product_name ?? ""}
        onClose={() => setUpgradePlan(null)}
        onConfirm={handleUpgradeConfirm}
      />
    </div>
  );
}
