const PasswordTab = () => {
  return (
    <div className="grid grid-cols-1 items-center justify-center">
      <div className="card bg-base-100 rounded-lg shadow-md p-6">
        <h2 className="card-title text-2xl font-bold">Password Update</h2>

        <div className="card-body flex flex-col gap-y-6">
          <p className="text-sm text-muted-foreground">
            Ensure your account is using a long, random password to stay secure
          </p>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Current Password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full focus:input-primary"
              placeholder="Enter current password"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">New Password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full focus:input-primary"
              placeholder="Enter new password"
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Confirm New Password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full focus:input-primary"
              placeholder="Confirm new password"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button className="btn btn-primary">Add Payment Method</button>
        </div>
      </div>
    </div>
  );
};

export default PasswordTab;
