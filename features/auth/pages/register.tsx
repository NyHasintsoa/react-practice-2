function Register() {
  return (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-bold">Create Your Account</h2>
        <p className="text-base-content/70">
          Get started with our platform today
        </p>
      </div>

      <form className="mt-6 space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Full Name</span>
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="input input-bordered w-full"
            required
          />
        </div>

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

        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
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
            <span className="label-text">Confirm Password</span>
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div className="form-control">
          <label className="label cursor-pointer justify-start gap-2">
            <input
              type="checkbox"
              className="checkbox checkbox-primary"
              required
            />
            <span className="label-text">
              I agree to the&nbsp;
              <a href="#" className="link link-primary">
                Terms and Conditions
              </a>
            </span>
          </label>
        </div>

        <button type="submit" className="btn btn-primary w-full mt-4">
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Already have an account?&nbsp;
        <a href="/sign-in" className="font-medium link link-primary">
          Sign In
        </a>
      </p>
    </>
  );
}

export default Register;
