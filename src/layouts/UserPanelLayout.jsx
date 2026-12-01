import { Outlet } from "react-router";
import PanelHeader from "../shared/components/headers/panelHeader/PanelHeader";
import { useEffect, useState } from "react";
import UserPanelMenu from "../features/userPanel/components/userPanelMenu/UserPanelMenu.jsx";
import useGetUserProfile from "../features/userPanel/components/userDetail/api/useGetUserProfile.js";

const UserPanelLayout = () => {
  const { getUserProfile } = useGetUserProfile();
  const [serverResponse, setServerResponse] = useState(undefined);
  useEffect(() => {
    const getUserProfileFromServer = async () => {
      const response = await getUserProfile();
      setServerResponse(response.data);
    };
    getUserProfileFromServer();
  }, []);
  const [showMenu, setShowMenu] = useState(false)
  return (
    <div className={`bg-surface w-screen min-h-screen max-h-fit flex justify-center items-center ${showMenu && "overflow-hidden h-screen"}`}>
      <div className="w-[calc(100%-64px)] h-240 my-8 gap-8 flex">
        <button
          onClick={() => {setShowMenu(!showMenu); console.log(showMenu)}}
          className="hidden max-[1135px]:flex fixed bottom-5 left-5 z-[1001] bg-primary text-white rounded-full w-14 h-14 items-center justify-center"
        >
          ☰
        </button>
        <div className={`w-80.25 h-full rounded-40 bg-background shrink-0 max-[1135px]:hidden`}>
          <UserPanelMenu setShowMenu={setShowMenu} showMenu={showMenu} />
        </div>
        <div className={`rounded-40 bg-background absolute left-0 top-0  ${showMenu ? "w-screen z-50 h-screen" : "w-full -z-50 h-0"}`}>
          <UserPanelMenu setShowMenu={setShowMenu} showMenu={showMenu} />
        </div>
        <div className="flex-1 h-full flex flex-col gap-8">
          <PanelHeader userInfo={serverResponse} />
          <div className="w-full flex-1 bg-background rounded-32 flex justify-center items-center shrink-0">
            <div className="w-[calc(100%-50px)] h-[calc(100%-50px)] overflow-y-auto max-[512px]:w-[calc(100vw-60px)]">
              <Outlet
                context={{
                  userInfo: serverResponse,
                  setUserInfo: setServerResponse,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPanelLayout;
