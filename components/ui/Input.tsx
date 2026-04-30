import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

const fieldClass =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white/90 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export function Input({ label, error, id, ...props }: InputProps) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-ink">
      {label}
      <input id={id} className={fieldClass} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error ? <span id={`${id}-error`} className="mt-1 block text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  );
}

export function Textarea({ label, error, id, ...props }: TextareaProps) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-ink">
      {label}
      <textarea id={id} className={`${fieldClass} min-h-32 resize-y`} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error ? <span id={`${id}-error`} className="mt-1 block text-xs font-medium text-red-600">{error}</span> : null}
    </label>
  );
}
