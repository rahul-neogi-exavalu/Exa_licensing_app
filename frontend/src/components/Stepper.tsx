interface StepperProps {
  steps: string[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="flex items-center gap-3">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isComplete = stepNumber < currentStep;
        const isActive = stepNumber === currentStep;

        return (
          <div key={step} className="flex flex-1 items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-semibold transition-colors duration-200 ${
                  isComplete
                    ? "bg-brand-500 text-white"
                    : isActive
                    ? "bg-brand-50 text-brand-600 ring-2 ring-brand-400"
                    : "bg-ink-100 text-ink-400"
                }`}
              >
                {isComplete ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  stepNumber
                )}
              </span>
              <span
                className={`hidden text-sm font-medium sm:inline ${
                  isActive ? "text-ink-900" : isComplete ? "text-ink-600" : "text-ink-400"
                }`}
              >
                {step}
              </span>
            </div>
            {stepNumber !== steps.length && (
              <span
                className={`h-0.5 flex-1 rounded-full transition-colors duration-200 ${
                  isComplete ? "bg-brand-500" : "bg-ink-100"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
