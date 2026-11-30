import { Link, useLocation, useNavigate } from "react-router";
import PrimaryButton from "../../PrimaryButton";
import MainLogo from "../../mainLogo/MainLogo";
import HeaderThemeToggle from "../components/headerThemeToggle/HeaderThemeToggle";
import { useState } from "react";
import MenuButton from "./components/menuButton/MenuButton";
import MenuPanel from "./components/menuPanel/MenuPanel";
const MainHeader = () => {
  const navigate = useNavigate();
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const location = useLocation()
  return (
    <div className="bg-transparent absolute left-0 top-0 py-6 w-full h-fit flex justify-between items-center">
      <div className="mr-10.5 flex items-center max-tablet:mr-4">
        <MainLogo />
        <div className="w-fit h-fit mr-8 flex gap-5 max-[782px]:hidden">
          <Link
            className={`${location.pathname == "/" ? "text-text3 font-bold" : "text-text2 font-regular"} font-Estedad-VF text-[20px]`}
            to={"/"}
          >
            صفحه اصلی
          </Link>
          <Link
            className={`${location.pathname == "/courses" || location.pathname.startsWith(`${"/course"}/`) ? "text-text3 font-bold" : "text-text2 font-regular"} font-Estedad-VF text-[20px] text-text2`}
            to={"/courses"}
          >
            دوره ها
          </Link>
          <Link
            className={`${location.pathname == "/news" || location.pathname.startsWith(`${"/news"}/`) ? "text-text3 font-bold" : "text-text2 font-regular"} font-Estedad-VF text-[20px] text-text2`}
            to={"/news"}
          >
            اخبار
          </Link>
          <Link
            className={`${location.pathname == "/teachers" || location.pathname.startsWith(`${"/teachers"}/`) ? "text-text3 font-bold" : "text-text2 font-regular"} font-Estedad-VF text-[20px] text-text2`}
            to={"/teachers"}
          >
            اساتید
          </Link>
        </div>
      </div>
      <div className="ml-10.5 flex items-center gap-5 max-[425px]:gap-3 max-tablet:ml-4">
        <div className="w-fit h-fit max-[416px]:hidden">
          <PrimaryButton
            width={"141px"}
            height={"46px"}
            rounded={50}
            fontWidth={400}
            type={"button"}
            innerHtml={
              localStorage.getItem("token") ? "داشبورد" : "ورود / ثبت نام"
            }
            marginTop={""}
            submitFunction={() => {
              if (localStorage.getItem("token")) {
                navigate("/dashboard");
              } else {
                navigate("/login");
              }
            }}
          />
        </div>

        <HeaderThemeToggle />

        <MenuButton
          onclick={() => {
            setIsMenuOpened(true);
          }}
        />
        <MenuPanel
          onClose={() => {
            setIsMenuOpened(false);
          }}
          isOpened={isMenuOpened}
        />
      </div>
    </div>
  );
};

export default MainHeader;
