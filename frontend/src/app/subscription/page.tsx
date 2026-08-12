import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, getPlans, getProducts, getSession } from "@/lib/api";
import { SubscriptionClient } from "./SubscriptionClient";

export default async function SubscriptionPage() {
  const cookieHeader = cookies().toString();
  const authHeaders = { Cookie: cookieHeader };

  let sessionData;
  try {
    sessionData = await getSession(authHeaders);
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      redirect("/login");
    }
    redirect("/login");
  }

  let plans: Awaited<ReturnType<typeof getPlans>> = [];
  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let loadError: string | null = null;

  try {
    [plans, products] = await Promise.all([getPlans(authHeaders), getProducts(authHeaders)]);
  } catch {
    loadError = "Unable to load subscription data right now. Please try again shortly.";
  }

  return (
    <SubscriptionClient
      user={sessionData.user}
      tenantName={sessionData.tenant_name}
      plans={plans}
      products={products}
      loadError={loadError}
    />
  );
}
