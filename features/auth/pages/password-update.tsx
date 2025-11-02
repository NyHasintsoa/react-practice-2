import { FormControl, SubmitButton } from "@/components/forms";
import { useForm, type FieldValues } from "react-hook-form";
import { UpdatePasswordSchema } from "../schemas/update-password.schema";
import { authService } from "../services";
import toast from "react-hot-toast";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, useParams } from "react-router";

function PasswordUpdate() {
  const { token } = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(UpdatePasswordSchema.schema),
  });
  const navigate = useNavigate();

  const onSubmit = async (data: FieldValues) => {
    try {
      const { success } = await authService.updatePassword(
        token ?? "token-here",
        data,
      );
      if (success) {
        toast.success("Mot de passe modifié avec succès !");
        navigate("/sign-in");
      }
    } catch {
      toast.error("Nous avons rencontrer une erreur");
    }
  };

  return (
    <>
      <h2 className="card-title text-3xl font-bold">Update Your Password</h2>
      <p className="text-base-content/70">Choose a new, strong password.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <FormControl
          register={register}
          errors={errors}
          options={UpdatePasswordSchema.newPassword}
          className="w-full"
          defaultValue={"Admin@123"}
        />

        <FormControl
          register={register}
          errors={errors}
          options={UpdatePasswordSchema.confirmPassword}
          className="w-full"
          defaultValue={"Admin@123"}
        />

        <SubmitButton
          submitting={isSubmitting}
          className="btn-primary mt-4 w-full"
        >
          Update Password &amp; Sign In
        </SubmitButton>
      </form>
    </>
  );
}

export default PasswordUpdate;
