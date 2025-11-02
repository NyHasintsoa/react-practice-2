import { useForm, type FieldValues } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormControl, SubmitButton } from "@/components/forms";
import { Link } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { SignInSchema } from "../schemas/sign-in.schema";
import SsoSection from "../components/sso-section";

function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(SignInSchema.schema),
  });
  const { login } = useAuth();

  const onSubmit = async (data: FieldValues) => {
    await login(data);
  };

  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-bold">Welcome Back!</h2>
        <p className="text-base-content/70">Sign in to access your account</p>
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <FormControl
          options={SignInSchema.email}
          register={register}
          errors={errors}
          defaultValue="admin@domain.com"
          className="input-bordered w-full"
        />

        <FormControl
          options={SignInSchema.password}
          register={register}
          errors={errors}
          defaultValue="Admin@123"
          className="input-bordered w-full"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              {...register(SignInSchema.rememberMe.name)}
              type={SignInSchema.rememberMe.type}
              className="checkbox checkbox-md checkbox-primary"
            />
            <span className="ml-2 text-sm text-surface-400 cursor-pointer">
              {SignInSchema.rememberMe.label}
            </span>
          </label>
          <Link
            to="/forgot-password"
            className="text-sm text-accent-400 hover:text-accent-300 font-medium transition-colors duration-200"
          >
            Mot de passe oublié ?
          </Link>
        </div>

        <SubmitButton submitting={isSubmitting} className="btn-primary w-full">
          Sign In
        </SubmitButton>
      </form>

      <SsoSection />

      <p className="mt-6 text-center text-sm">
        Don't have an account?&nbsp;
        <Link to="/sign-up" className="font-medium link link-primary">
          Sign Up
        </Link>
      </p>
    </>
  );
}

export default SignIn;
