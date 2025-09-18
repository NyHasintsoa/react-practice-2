import { cn } from "@/libs/utils";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  submitting: boolean;
  children: ReactNode;
}

const SubmitButton = forwardRef<HTMLButtonElement, IProps>(
  ({ className, submitting, children, ...props }, ref) => {
    return (
      <button
        type="submit"
        className={cn(`btn`, className)}
        ref={ref}
        disabled={submitting}
        {...props}
      >
        {submitting && (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);

SubmitButton.displayName = "Button";

export { SubmitButton };
