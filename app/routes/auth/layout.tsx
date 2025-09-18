import { Outlet } from "react-router";

function AuthLayout() {
  return (
    <main className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default AuthLayout;
