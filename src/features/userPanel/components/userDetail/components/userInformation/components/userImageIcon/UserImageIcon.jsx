import { useState } from "react";
import pencilIcon from "../../../../assets/pencil.png";
import UserImagePanel from "../userImagePanel/UserImagePanel.jsx";
import profileInitialValue from "../../../../../../../../assets/imageInitialValue.png";

const UserImageIcon = ({ userInfo, setUserInfo }) => {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  return (
    <div className="w-40.5 h-40.5 relative">
      <img
        src={userInfo?.currentPictureAddress || profileInitialValue}
        onError={(e) => {
          e.currentTarget.onerror = false;
          e.currentTarget.src = profileInitialValue;
        }}
        className="w-40.5 h-40.5 rounded-full"
      />
      <div
        className="bg-background1 w-12 h-12 rounded-full shadow-[0px_4px_4px_0px_#00000040] absolute flex items-center justify-center bottom-1.5 left-1.5"
        onClick={() => setIsEditProfileOpen(true)}
      >
        <img src={pencilIcon} className="w-5 h-5" />
      </div>

      <UserImagePanel
        isEditProfileOpen={isEditProfileOpen}
        setIsEditProfileOpen={setIsEditProfileOpen}
        userInfo={userInfo}
        setUserInfo={setUserInfo}
      />
    </div>
  );
};

export default UserImageIcon;
