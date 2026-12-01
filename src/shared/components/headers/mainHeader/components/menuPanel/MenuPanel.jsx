import closeIcon from "./assets/close.png";
import MainLogo from "../../../../mainLogo/MainLogo";
import SocialMedia from "../../../../footer/components/socialMedia/SocialMedia";
import NavigationMenuNavLink from "./components/navigationMenuNavLink/NavigationMenuNavLink";
const MenuPanel = ({ onClose, isOpened }) => {
  return (
    <div
      className={`bg-[#2F2F2F] min-h-screen absolute top-0 left-0 transition-all duration-300 ease-in-out z-50 ${isOpened ? "w-full" : "w-0"}`}
    >
      <div
        className={`w-full h-full flex justify-between items-center flex-col ${isOpened ? "" : "hidden"}`}
      >
        <div className="w-[calc(100%-32px)] flex justify-between items-center mt-4">
          <MainLogo blueText={true} />
          <div className="w-14 h-14 flex justify-center items-center">
            <img src={closeIcon} className="w-3.5 h-3.5" onClick={onClose} />
          </div>
        </div>
        <div className="w-[calc(100%-32px)] h-fit" onClick={onClose}>
          <NavigationMenuNavLink tittle={"صفحه اصلی"} link={"/"} />
          <NavigationMenuNavLink tittle={"دوره ها"} link={"/courses"} />
          <NavigationMenuNavLink tittle={"اخبار ها"} link={"/news"} />
          <NavigationMenuNavLink tittle={"اساتید"} link={"/teachers"} />
          <div className="h-fit max-[416px]:block hidden">
            <NavigationMenuNavLink
              tittle={
                localStorage.getItem("token") ? "داشبورد" : "ورود / ثبت نام"
              }
              link={localStorage.getItem("token") ? "/dashboard":"/login"}
            />
          </div>
        </div>
        <div
          className="w-[calc(100%-32px)] border-t border-[#FFFFFF] flex justify-center items-center h-25 mb-7"
          onClick={onClose}
        >
          <SocialMedia darkLogo={false} />
        </div>
      </div>
    </div>
  );
};

export default MenuPanel;
