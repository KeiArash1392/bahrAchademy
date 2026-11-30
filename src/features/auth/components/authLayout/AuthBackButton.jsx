import homeImage from "../../assets/home.png"
import rightArrow from "../../assets/rightArrow.png"
import { Link } from "react-router";

const AuthBackButton = ({ isBackButtonGoHome, back }) => {
  return (
    <Link className="absolute right-22 top-15 max-tablet:right-[calc(50px)] max-mobile:right-[30px] max-laptop:top-6 max-laptop:right-10 max-mobile:top-3 w-fit h-fit flex items-center gap-2" to={back}>
      <img src={isBackButtonGoHome ? homeImage : rightArrow} className="w-5.5 h-5"/>
      <h1 className="font-Estedad-VF font-bold text-[14px] text-text">{isBackButtonGoHome ? "صفحه اصلی" : "بازگشت"}</h1>
    </Link>
  );
};

export default AuthBackButton;
