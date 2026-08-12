"use client";

import { useState } from "react";
import { Button } from "./Button";

interface UpgradePlanModalProps {
  open: boolean;
  currentPlanName: string;
  newPlanName: string;
  productName: string;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export function UpgradePlanModal({
  open,
  currentPlanName,
  newPlanName,
  productName,
  onClose,
  onConfirm,
}: UpgradePlanModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open) return null;

  const handleConfirm = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      await onConfirm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/50 px-4 py-8 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm rounded-xl2 border border-ink-100 bg-white p-8 shadow-card">
        <h2 className="text-xl font-bold tracking-tight text-ink-900">Upgrade plan</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Switch your <span className="font-medium text-ink-700">{productName}</span> license
          from <span className="font-medium text-ink-700">{currentPlanName}</span> to{" "}
          <span className="font-medium text-ink-700">{newPlanName}</span>?
        </p>

        {error && (
          <div className="mt-5 rounded-lg border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-600">
            {error}
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <Button type="button" variant="outline" size="lg" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="button" fullWidth size="lg" isLoading={isSubmitting} onClick={handleConfirm}>
            {isSubmitting ? "Upgrading..." : "Confirm upgrade"}
          </Button>
        </div>
      </div>
    </div>
  );
}
