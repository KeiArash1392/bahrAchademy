import { useState } from "react";
import sunImage from "../../assets/sun.png";
import moonImage from "../../assets/moon.png";
const AuthThemeToggle = () => {
  const [isThemeLight, setIsThemeLight] = useState(
    document.documentElement.classList.contains("dark") ? false : true,
  );
  const themeToggle = () => {
    const newIsThemeLight = !isThemeLight;
    setIsThemeLight(newIsThemeLight);
    newIsThemeLight
      ? document.documentElement.classList.remove("dark")
      : document.documentElement.classList.add("dark");
  };
  return (
    <div
      className={`w-16 h-7 rounded-[50px] transition duration-300 flex justify-between items-center ${isThemeLight ? "bg-[#E0E0E0] border border-[#F8BC24]" : "bg-[#455A64] border border-[#37474F]"}`}
      onClick={themeToggle}
    >
      <img
        src={isThemeLight ? sunImage : moonImage}
        className={`h-5 absolute ${isThemeLight ? "w-5 left-1" : "right-1 w-4.25"}`}
      />
      <div
        className={`w-5 h-5 absolute ${isThemeLight ? "bg-[#FFDF9B] border-2 border-[#F8B524] right-1" : "left-1 bg-[#37474F] border-2 border-[#263238]"} rounded-full`}
      ></div>
    </div>
  );
};

export default AuthThemeToggle;
