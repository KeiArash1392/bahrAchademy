import { useNavigate } from "react-router";
import homeIcon from "../../assets/homeIcon.png";

const HomeButton = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/");
  };
  return (
    <button
      className="w-14 h-14 bg-[#008C78] rounded-full flex justify-center items-center"
      onClick={handleClick}
    >
      <img src={homeIcon} className="w-7 h-7" />
    </button>
  );
};

export default HomeButton;
