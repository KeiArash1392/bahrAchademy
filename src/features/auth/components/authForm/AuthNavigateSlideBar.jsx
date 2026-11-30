import { Link } from "react-router";
const AuthNavigateSlideBar = ({
  to,
  firstText,
  secondText,
}) => {
  return (
    <div className="flex w-fit h-fit mt-6 gap-1">
      <p className="font-Estedad-VF font-regular text-[14px] text-text2">
        {firstText}
      </p>
      <Link
        className="font-Estedad-VF font-regular text-[14px] text-text3"
        to={to}

      >
        {secondText}
      </Link>
    </div>
  );
};

export default AuthNavigateSlideBar;
