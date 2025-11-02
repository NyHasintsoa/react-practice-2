import { FormControl, SubmitButton } from "@/components/forms";
import { useForm, type FieldValues } from "react-hook-form";
import { Link } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "@/hooks/useAuth";
import { SignUpSchema } from "../schemas/sign-up.schema";
import SsoSection from "../components/sso-section";

function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(SignUpSchema.schema),
  });
  const { signUp } = useAuth();

  const onSubmit = async (data: FieldValues) => {
    await signUp(data);
  };

  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-bold">Create Your Account</h2>
        <p className="text-base-content/70">
          Get started with our platform today
        </p>
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <FormControl
          register={register}
          errors={errors}
          options={SignUpSchema.fullName}
          defaultValue={"John Doe"}
          className="w-full"
        />

        <FormControl
          register={register}
          errors={errors}
          options={SignUpSchema.email}
          defaultValue={"john.doe@domain.com"}
          className="w-full"
        />

        <FormControl
          register={register}
          errors={errors}
          options={SignUpSchema.password}
          defaultValue={"Admin@123"}
          className="w-full"
        />

        <FormControl
          register={register}
          errors={errors}
          options={SignUpSchema.confirmPassword}
          defaultValue={"Admin@123"}
          className="w-full"
        />

        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-2">
            <input
              {...register(
                SignUpSchema.agreeTerms.name,
                SignUpSchema.agreeTerms.rules
              )}
              type={SignUpSchema.agreeTerms.type}
              className="checkbox checkbox-primary"
            />
            <span className="label-text">
              I agree to the&nbsp;
              <a href="#" className="link link-primary">
                Terms and Conditions
              </a>
            </span>
          </label>
          {errors[SignUpSchema.agreeTerms.name] && (
            <p className="text-red-600">
              {errors[SignUpSchema.agreeTerms.name]?.message?.toString()}
            </p>
          )}
        </div>

        <SubmitButton
          submitting={isSubmitting}
          className="btn-primary w-full mt-4"
        >
          Create Account
        </SubmitButton>
      </form>

      <SsoSection />

      <p className="mt-6 text-center text-sm">
        Already have an account?&nbsp;
        <Link to="/sign-in" className="font-medium link link-primary">
          Sign In
        </Link>
      </p>
    </>
  );
}

export default SignUp;
