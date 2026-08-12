"use client";

import { FormEvent, useEffect, useState } from "react";
import { Input } from "./Input";
import { Button } from "./Button";

export interface BuyPlanFormValues {
  full_name: string;
  email: string;
  organization_name: string;
  phone?: string;
  notes?: string;
}

interface BuyPlanModalProps {
  open: boolean;
  planName: string;
  productName: string;
  defaultValues: BuyPlanFormValues;
  onClose: () => void;
  onSubmit: (values: BuyPlanFormValues) => Promise<void>;
}

export function BuyPlanModal({
  open,
  planName,
  productName,
  defaultValues,
  onClose,
  onSubmit,
}: BuyPlanModalProps) {
  const [values, setValues] = useState<BuyPlanFormValues>(defaultValues);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setValues(defaultValues);
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, planName]);

  if (!open) return null;

  const update = (field: keyof BuyPlanFormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!values.full_name.trim() || !values.email.trim() || !values.organization_name.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 px-4 py-8 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md rounded-xl2 border border-ink-100 bg-white p-8 shadow-card">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-ink-900">Contact Exavalu</h2>
            <p className="mt-1 text-sm text-ink-500">
              {planName} &middot; {productName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-600">
            {error}
          </div>
        )}

        <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
          <Input
            label="Full name"
            type="text"
            value={values.full_name}
            onChange={update("full_name")}
            required
          />
          <Input
            label="Email"
            type="email"
            value={values.email}
            onChange={update("email")}
            required
          />
          <Input
            label="Company / Organization name"
            type="text"
            value={values.organization_name}
            onChange={update("organization_name")}
            required
          />
          <Input
            label="Phone number (optional)"
            type="tel"
            value={values.phone ?? ""}
            onChange={update("phone")}
          />
          <div className="w-full">
            <label className="mb-1.5 block text-sm font-medium text-ink-700">
              Additional notes (optional)
            </label>
            <textarea
              value={values.notes ?? ""}
              onChange={update("notes")}
              rows={3}
              className="w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-300 transition-all duration-150 ease-out focus:outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
              placeholder="Anything we should know?"
            />
          </div>

          <div className="mt-2 flex gap-3">
            <Button type="button" variant="outline" size="lg" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Contact sales team"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
