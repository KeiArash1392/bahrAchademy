import { useNavigate } from "react-router";
import MainLogo from "../../../../shared/components/mainLogo/MainLogo";
import UserPanelMenuCard from "./components/UserPanelMenuCard";
import menuCardList from "./data/menuCardData.js";
import { useState } from "react";
import defenderIcon from "../../assets/menu/defender/defender.png";
import selectedDefenderIcon from "../../assets/menu/defender/selectedDefender.png";
import logOutIcon from "../../assets/menu/logOut/logOut.png";

const UserPanelMenu = ({showMenu, setShowMenu}) => {
  const navigate = useNavigate();
  const menuCardList2 = [
    {
      title: "تنظیمات امنیتی",
      icon: defenderIcon,
      selectedIcon: selectedDefenderIcon,
      to: "/securitySettings",
    },
  ];

  return (
    <div className="w-full h-full flex items-start flex-col">
      <div className="w-fit h-fit mt-6 mr-6">
        <MainLogo />
      </div>
      <span className="font-Estedad-VF font-regular text-[16px] text-gray-400 mr-9 mt-9">
        منو
      </span>
      {menuCardList.map((item) => (
        <UserPanelMenuCard
          title={item.title}
          icon={item.icon}
          selectedIcon={item.selectedIcon}
          onClick={() => {
            navigate(item.to);
            setShowMenu(false)
          }}
          path={item.to}
        />
      ))}
      <span className="font-Estedad-VF font-regular text-[16px] text-gray-400 mr-9 mt-9">
        عمومی
      </span>
      {menuCardList2.map((item) => (
        <UserPanelMenuCard
          title={item.title}
          icon={item.icon}
          selectedIcon={item.selectedIcon}
          onClick={() => {
            navigate(item.to);
            setShowMenu(false)
          }}
          path={item.to}
        />
      ))}
      <UserPanelMenuCard
        title={"خروج از حساب"}
        icon={logOutIcon}
        selectedIcon={logOutIcon}
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/")
          window.location.reload();
          setShowMenu(false)
        }}
        path={"#"}
      />
    </div>
  );
};

export default UserPanelMenu;
