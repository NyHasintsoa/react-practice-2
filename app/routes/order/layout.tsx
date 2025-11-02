import Header from "@/components/layouts/header";
import { ScrollToTop } from "@/components/ui";
import { Outlet } from "react-router";

function OrderLayout() {
  return (
    <div className="min-h-screen">
      <Header />

      <Outlet />

      <ScrollToTop />
    </div>
  );
}

export default OrderLayout;
