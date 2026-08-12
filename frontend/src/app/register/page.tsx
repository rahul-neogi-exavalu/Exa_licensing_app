"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { Input } from "@/components/Input";
import { PasswordInput } from "@/components/PasswordInput";
import { Button } from "@/components/Button";
import { Stepper } from "@/components/Stepper";
import { ApiError, registerUser } from "@/lib/api";

interface FormErrors {
  organization?: string;
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
  form?: string;
}

const STEPS = ["Organization", "Account details", "Security"];

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [organization, setOrganization] = useState("");
  const [domain, setDomain] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleContinueFromOrganization = () => {
    const nextErrors: FormErrors = {};

    if (!organization.trim()) nextErrors.organization = "Organization name is required";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStep(2);
  };

  const handleContinueFromAccount = () => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = "Full name is required";

    if (!email) nextErrors.email = "Email is required";
    else if (!validateEmail(email)) nextErrors.email = "Enter a valid email address";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStep(3);
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!password) nextErrors.password = "Password is required";
    else if (password.length < 8) nextErrors.password = "Use at least 8 characters";

    if (!confirmPassword) nextErrors.confirmPassword = "Please confirm your password";
    else if (password !== confirmPassword) nextErrors.confirmPassword = "Passwords do not match";

    if (!agreed) nextErrors.terms = "You must accept the terms to continue";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsLoading(true);
    try {
      await registerUser({
        tenant_name: organization,
        domain: domain.trim() || undefined,
        email,
        full_name: name,
        password,
      });
      setSuccess(true);
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Something went wrong. Please try again.";
      setErrors({ form: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Datalytics Platform"
      title="Get your data pipeline running in minutes."
      description="Join teams using Datalytics to discover, map, ingest, and reconcile data at scale — all from a single unified platform."
      features={[
        "Free tier available, no credit card",
        "Guided source-to-target mapping",
        "Enterprise-grade recon & governance",
      ]}
    >
      <div className="rounded-xl2 border border-ink-100 bg-white p-8 shadow-soft sm:p-10">
        {success ? (
          <div className="flex flex-col items-center py-6 text-center animate-fade-in">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900">Account created</h2>
            <p className="mt-2 max-w-xs text-sm text-ink-500">
              Welcome to Datalytics, {name.split(" ")[0] || "there"}. You&apos;re all set to sign in.
            </p>
            <Link href="/login" className="mt-7 w-full">
              <Button fullWidth size="lg">
                Continue to sign in
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-ink-900">Create your account</h2>
              <p className="mt-2 text-sm text-ink-500">
                Start your Datalytics journey — free to get started.
              </p>
            </div>

            <div className="mb-8">
              <Stepper steps={STEPS} currentStep={step} />
            </div>

            {errors.form && (
              <div className="mb-6 rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-600">
                {errors.form}
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-5 animate-fade-in">
                <Input
                  label="Organization name"
                  type="text"
                  placeholder="Acme Pvt. Ltd."
                  autoComplete="organization"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  error={errors.organization}
                  icon={<BuildingIcon />}
                />

                <Input
                  label="Organization domain (optional)"
                  type="text"
                  placeholder="acme.com"
                  autoComplete="off"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  icon={<GlobeIcon />}
                />

                <Button
                  type="button"
                  fullWidth
                  size="lg"
                  className="mt-1"
                  onClick={handleContinueFromOrganization}
                >
                  Continue
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5 animate-fade-in">
                <Input
                  label="Full name"
                  type="text"
                  placeholder="Jane Doe"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  error={errors.name}
                  icon={<UserIcon />}
                />

                <Input
                  label="Email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                  icon={<MailIcon />}
                />

                <div className="mt-1 flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleBack}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    fullWidth
                    size="lg"
                    onClick={handleContinueFromAccount}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form className="flex flex-col gap-5 animate-fade-in" onSubmit={handleSubmit} noValidate>
                <PasswordInput
                  label="Password"
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                />

                <PasswordInput
                  label="Confirm password"
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  error={errors.confirmPassword}
                />

                <div>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 h-4 w-4 flex-none rounded border-ink-300 text-brand-500 focus:ring-4 focus:ring-brand-100"
                    />
                    <span className="text-sm text-ink-600">
                      I agree to the{" "}
                      <a href="#" className="font-medium text-brand-600 hover:text-brand-700">
                        Terms of Service
                      </a>{" "}
                      and{" "}
                      <a href="#" className="font-medium text-brand-600 hover:text-brand-700">
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-1.5 text-xs font-medium text-brand-600">{errors.terms}</p>
                  )}
                </div>

                <div className="mt-1 flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleBack}
                    disabled={isLoading}
                  >
                    Back
                  </Button>
                  <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
                    {isLoading ? "Creating account..." : "Create account"}
                  </Button>
                </div>
              </form>
            )}

            <p className="mt-8 text-center text-sm text-ink-500">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-brand-600 hover:text-brand-700">
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </AuthLayout>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 7l9 6 9-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 20c1.5-4 5-5.5 7.5-5.5s6 1.5 7.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 7h1M8 11h1M8 15h1M15 7h1M15 11h1M15 15h1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 21v-3.5a2 2 0 012-2 2 2 0 012 2V21" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 12h17M12 3.5a13 13 0 013.5 8.5A13 13 0 0112 20.5 13 13 0 018.5 12 13 13 0 0112 3.5z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
