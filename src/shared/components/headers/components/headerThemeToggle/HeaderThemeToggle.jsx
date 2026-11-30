import sunImage from "./assets/sun.png";
import moonImage from "./assets/moon.png";
import { useState } from "react";
const HeaderThemeToggle = () => {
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
      className={`${isThemeLight ? "bg-[#FFDF9B]" : "bg-[#455A64]"} w-14 h-14 rounded-full flex justify-center items-center`}
      onClick={themeToggle}
    >
      <img
        src={isThemeLight ? sunImage : moonImage}
        className={`h-7 ${isThemeLight ? "w-7" : "w-6"}`}
      />
    </div>
  );
};

export default HeaderThemeToggle;
