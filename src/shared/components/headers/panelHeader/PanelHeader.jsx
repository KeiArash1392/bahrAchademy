import HeaderThemeToggle from "../components/headerThemeToggle/HeaderThemeToggle";
import HomeButton from "./components/homeButton/HomeButton";
import UserProfile from "./components/userProfile/UserProfile";

const PanelHeader = ({ userInfo = undefined }) => {
  return (
    <div className="w-full h-22 shrink-0 rounded-32 bg-background flex justify-center items-center">
      <div className="w-[calc(100%-50px)] h-[calc(100%-30px)] flex justify-between items-center max-[512px]:justify-end">
        <div className="max-[512px]:hidden">
          <UserProfile
            profile={userInfo?.currentPictureAddress}
            name={
              userInfo ? 
              (!userInfo?.fName ? "" : userInfo?.fName) +
              " " +
              (!userInfo?.lName ? "" : userInfo?.lName) : undefined
            }
          />
        </div>
        <div className="w-fit h-fit flex gap-7">
          <HeaderThemeToggle />
          <HomeButton />
        </div>
      </div>
    </div>
  );
};

export default PanelHeader;
