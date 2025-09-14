function PasswordRecovery() {
  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-bold">Forgot Your Password?</h2>
        <p className="text-base-content/70">
          No problem. Enter your email address and we'll send you a reset link.
        </p>
      </div>
      <form className="mt-6 space-y-6">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Email Address</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="input input-bordered w-full"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Send Reset Link
        </button>
      </form>
      <p className="mt-6 text-center text-sm">
        Remembered your password?&nbsp;
        <a href="/sign-in" className="font-medium link link-primary">
          Sign In
        </a>
      </p>
    </>
  );
}

export default PasswordRecovery;
