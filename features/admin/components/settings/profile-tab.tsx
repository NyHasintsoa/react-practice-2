import useConfirm from "@/hooks/useConfirm";
import {
  HardDriveUploadIcon,
  Image,
  MessageCircleWarning,
  Trash2Icon,
  UserRoundXIcon,
} from "lucide-react";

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
        "\n###########################################\n",
      );
    }
  };

  return (
    <>
      <div className="card bg-base-100 rounded-lg shadow-md p-6">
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
          <div className="form-control">
            <label className="label">
              <span className="label-text">First Name</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full focus:input-primary"
              defaultValue="John"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Last Name</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full focus:input-primary"
              defaultValue="Doe"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              className="input input-bordered w-full focus:input-primary"
              defaultValue="john.doe@domain.com"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Phone Number</span>
            </label>
            <input
              type="tel"
              className="input input-bordered w-full focus:input-primary"
              defaultValue="+1 (555) 123-4567"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>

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
