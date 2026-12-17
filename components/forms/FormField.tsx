type Props = {
  id: string;
  label: string;
  requiredMark?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
};

/** Label, optional hint and an error message tied to the control with aria. */
export function FormField({ id, label, requiredMark, hint, error, children }: Props) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink-900">
        {label} {requiredMark && <span className="font-normal text-ink-600">{requiredMark}</span>}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-sm text-ink-600">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={errorId} className="mt-1 text-sm font-medium text-red-800" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const fieldClass =
  "w-full min-h-12 rounded-lg border border-ink-200 bg-white px-3 text-base text-ink-900 aria-[invalid=true]:border-red-800";
