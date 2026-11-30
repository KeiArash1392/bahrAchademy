import { Outlet } from "react-router";
import MainHeader from "../shared/components/headers/mainHeader/MainHeader";
import Footer from "../shared/components/footer/Footer";

const MainLayout = () => {
  return (
    <div className="bg-background">
      <MainHeader />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
