import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { Outlet } from "react-router";

function OrderLayout() {
  return (
    <div className="min-h-screen">
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}

export default OrderLayout;
