import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { CookieBanner, ScrollToTop } from "@/components/ui";
import { Outlet } from "react-router";

function HomeLayout() {
  return (
    <div className="min-h-screen">
      <Header />

      <Outlet />

      <ScrollToTop />

      <CookieBanner />

      <Footer />
    </div>
  );
}

export default HomeLayout;
