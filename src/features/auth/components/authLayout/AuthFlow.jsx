import { Outlet, useLocation } from "react-router";
import AuthLayout from "../../layouts/AuthLayout";
export const AuthFlow = ({ panelData, isTheFormRight = true }) => {
  const { pathname } = useLocation();

  const currentPanelData =
    panelData[pathname] ||
    (pathname.startsWith("/reset-password/")
      ? panelData["/reset-password/:resetValue"]
      : {});
  return (
    <div className="w-full min-h-screen py-6 bg-background1 flex justify-center items-center">
      <AuthLayout isTheFormRight={isTheFormRight} {...currentPanelData}>
        <Outlet />
      </AuthLayout>
    </div>
  );
};

export default AuthFlow;
