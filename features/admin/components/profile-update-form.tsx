import { FormControl, SubmitButton } from "@/components/forms";
import { HardDriveUploadIcon, Image, Trash2Icon } from "lucide-react";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAccount } from "@/hooks/useAccount";
import { profileService } from "../services/settings/profile.service";
import toast from "react-hot-toast";
import type { ApiError } from "@/libs/utils";
import { ProfileUpdateSchema } from "../schemas/profile-update.schema";

function ProfileUpdateForm() {
  const { account, setAccount } = useAccount();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ProfileUpdateSchema.schema),
  });

  const onSubmit = async (data: FieldValues) => {
    try {
      const { data: userInfo, message } =
        await profileService.updateProfileUser(data);
      setAccount(userInfo);
      toast.success(message);
    } catch (error: unknown) {
      toast.error((error as ApiError).message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="card bg-base-100 rounded-lg shadow-md p-6"
    >
      <h2 className="card-title text-2xl font-bold">Personal Information</h2>

      <div className="card-body flex flex-col md:flex-row items-center mb-6">
        <div className="mb-4 md:mb-0 md:mr-6">
          <div className="w-20 h-20 shrink-0 rounded-full flex items-center justify-center text-gray-400 border-2 border-gray-300 border-dotted dark:border-neutral-700 dark:text-neutral-600">
            <Image className="shrink-0 size-7" strokeWidth={1} />
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="btn btn-primary">
            <HardDriveUploadIcon size={20} />
            Upload New Photo
          </button>
          <button className="btn btn-outline btn-error">
            <Trash2Icon size={20} />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <FormControl
          register={register}
          options={ProfileUpdateSchema.firstName}
          errors={errors}
          className="w-full focus:input-primary"
        />

        <FormControl
          register={register}
          options={ProfileUpdateSchema.lastName}
          errors={errors}
          className="w-full focus:input-primary"
        />

        <FormControl
          register={register}
          options={ProfileUpdateSchema.phone}
          errors={errors}
          defaultValue={account.phone}
          className="w-full focus:input-primary"
        />
      </div>

      <div className="flex justify-end">
        <SubmitButton submitting={isSubmitting} className="btn-primary">
          Save changes
        </SubmitButton>
      </div>
    </form>
  );
}

export default ProfileUpdateForm;
