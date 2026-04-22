import { useConfirm } from "@/hooks/useConfirm";
import { MessageCircleWarning, UserRoundXIcon } from "lucide-react";
import ProfileUpdateForm from "../profile-update-form";

const ProfileTab = () => {
  const { confirm } = useConfirm();

  const deleteAccount = async () => {
    if (
      await confirm({
        modalType: "warning",
        title: "Delete User Account ?",
        content: "Do you really want to delete your account?",
        confirmLabel: "Delete Account",
      })
    ) {
      console.log(
        "\n###########################################\n",
        "User Deleted Successfully",
        "\n###########################################\n"
      );
    }
  };

  return (
    <>
      <ProfileUpdateForm />

      <div className="card bg-base-100 rounded-lg shadow-md p-6 mt-6">
        <h2 className="card-title text-2xl font-bold">Delete Account</h2>

        <p className="text-sm text-muted-foreground my-3">
          Delete your account and all of its resources
        </p>

        <div className="card-body my-3 rounded-lg border border-red-100 bg-red-50 p-4 dark:border-red-200/10 dark:bg-red-700/10">
          <div className="relative space-y-0.5 text-red-600 dark:text-red-100">
            <p className="font-medium">
              <MessageCircleWarning className="inline-block me-3" size={30} />
              Warning
            </p>
            <p className="text-sm mt-3">
              Please proceed with caution, this cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={deleteAccount}
            type="button"
            className="btn bg-red-600"
          >
            <UserRoundXIcon size={20} />
            Delete Account
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfileTab;
