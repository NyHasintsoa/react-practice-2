import { cn } from "@/libs/utils";
import type { InputFieldOptions } from "@/types";
import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import type {
  FieldErrors,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  register: UseFormRegister<FieldValues>;
  options: InputFieldOptions;
  errors: FieldErrors<FieldValues>;
  helper?: ReactNode;
}

const FormControl = forwardRef<HTMLInputElement, InputProps>(
  ({ register, className, errors, helper, id, options, ...props }, ref) => {
    const inputId = id || `input-${options.name}`;
    const errorField = errors[options.name];

    return (
      <div className="form-control">
        <label htmlFor={inputId} className="label">
          <span className="label-text">{options.label}</span>
        </label>
        <input
          {...register(options.name, options.rules)}
          id={inputId}
          type={options.type}
          placeholder={options.placeholder}
          className={cn("input", className, errorField && "border-red-600")}
          ref={ref}
          {...props}
        />
        {errorField && (
          <p className="text-red-600">{errorField.message?.toString()}</p>
        )}
        {helper && !errorField && (
          <div className="text-sm text-surface-500">{helper}</div>
        )}
      </div>
    );
  }
);

FormControl.displayName = "FormControl";

export { FormControl };
