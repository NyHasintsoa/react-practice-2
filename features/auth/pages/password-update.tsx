function PasswordUpdate() {
  return (
    <>
      <h2 className="card-title text-3xl font-bold">Update Your Password</h2>
      <p className="text-base-content/70">Choose a new, strong password.</p>
      <form className="mt-6 space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">New Password</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="input input-bordered w-full"
            required
          />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Confirm New Password</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="input input-bordered w-full"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-full mt-4">
          Update Password &amp; Sign In
        </button>
      </form>
    </>
  );
}

export default PasswordUpdate;
