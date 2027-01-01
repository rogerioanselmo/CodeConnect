import type { ComponentPropsWithoutRef } from 'react';

interface FormFieldProps extends ComponentPropsWithoutRef<'input'> {
  id: string;
  label: string;
}

export function FormField({ id, label, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-lg leading-7">{label}</label>
      <input {...inputProps} id={id} className="h-10 w-full rounded bg-field px-4 text-[15px] text-surface placeholder:text-surface" />
    </div>
  );
}
