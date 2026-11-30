import { Outlet, useOutletContext } from "react-router";
import UserDetailNavigationBar from "../components/userDetail/components/userDetailNavigationBar/UserDetailNavigationBar";

const UserDetailLayout = () => {
  const { userInfo,setUserInfo } = useOutletContext();
  return (
    <div className="w-full h-full">
      <UserDetailNavigationBar />
      <div className="w-full h-[calc(100%-150px)] mt-13">
        <Outlet context={{userInfo: userInfo,setUserInfo:setUserInfo}} />
      </div>
    </div>
  );
};

export default UserDetailLayout;
