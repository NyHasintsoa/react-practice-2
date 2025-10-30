import { FormControl, SubmitButton } from "@/components/forms";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type FieldValues } from "react-hook-form";
import { Link } from "react-router";
import { ForgotPasswordSchema } from "../schemas/forgot-password.schema";
import { authService } from "../services";
import { useState } from "react";
import toast from "react-hot-toast";

function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm({
    resolver: yupResolver(ForgotPasswordSchema.schema),
  });
  const [isSend, setIsSend] = useState<boolean>(false);

  const onSubmit = async (data: FieldValues) => {
    try {
      const { success } = await authService.forgotPassword(data);
      if (success) {
        setIsSend(true);
      }
    } catch {
      toast.error("Nous avons rencontrer une erreur");
    }
  };

  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-bold">Forgot Your Password?</h2>
        <p className="text-base-content/70">
          No problem. Enter your email address and we'll send you a reset link.
        </p>
      </div>

      <form className="mt-6 space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <FormControl
          className="w-full"
          options={ForgotPasswordSchema.email}
          errors={errors}
          defaultValue="admin@domain.com"
          register={register}
        />

        {isSend && (
          <div className="border border-success rounded-md px-5 py-2 bg-success/10 text-center">
            Email envoyée à&nbsp;
            <span className="font-bold">
              {getValues(ForgotPasswordSchema.email.name)}
            </span>
          </div>
        )}

        <SubmitButton
          disabled={isSend}
          className="btn-primary w-full"
          submitting={isSubmitting}
        >
          Send Reset Link
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm">
        Remembered your password?&nbsp;
        <Link to="/sign-in" className="font-medium link link-primary">
          Sign In
        </Link>
      </p>
    </>
  );
}

export default ForgotPassword;
