import { InputHTMLAttributes, forwardRef, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, id, className = "", ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-ink-700"
        >
          {label}
        </label>
        <div className="relative">
          {icon && (
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={`h-11 w-full rounded-lg border bg-white text-sm text-ink-900 placeholder:text-ink-300
              transition-all duration-150 ease-out
              focus:outline-none focus:ring-4
              ${icon ? "pl-10" : "pl-3.5"} pr-3.5
              ${
                error
                  ? "border-brand-400 focus:border-brand-500 focus:ring-brand-100"
                  : "border-ink-200 focus:border-brand-400 focus:ring-brand-100"
              } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-xs font-medium text-brand-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
