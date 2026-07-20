import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label className="font-body text-xs font-semibold uppercase tracking-wider text-clay">
          {label}
        </label>
        <input
          ref={ref}
          className={`px-4 py-3 bg-linen/30 border ${
            error ? 'border-rosewood' : 'border-clay/20'
          } rounded-lg font-body text-sm text-mocha placeholder-clay/50 focus:outline-none focus:ring-2 focus:ring-rosewood/40 transition-all ${className}`}
          {...props}
        />
        {error && (
          <span className="font-body text-xs text-rosewood mt-0.5 font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        <label className="font-body text-xs font-semibold uppercase tracking-wider text-clay">
          {label}
        </label>
        <textarea
          ref={ref}
          rows={5}
          className={`px-4 py-3 bg-linen/30 border ${
            error ? 'border-rosewood' : 'border-clay/20'
          } rounded-lg font-body text-sm text-mocha placeholder-clay/50 focus:outline-none focus:ring-2 focus:ring-rosewood/40 transition-all resize-none ${className}`}
          {...props}
        />
        {error && (
          <span className="font-body text-xs text-rosewood mt-0.5 font-medium">
            {error}
          </span>
        )}
      </div>
    );
  }
);

FormTextarea.displayName = 'FormTextarea';
