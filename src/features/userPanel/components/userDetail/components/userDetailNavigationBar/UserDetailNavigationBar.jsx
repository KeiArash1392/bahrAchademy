import { useNavigate } from "react-router";
import UserDetailNavigationBarCard from "./components/UserDetailNavigationBarCard";

const UserDetailNavigationBar = () => {
  const navigate = useNavigate();
  return (
    <div className="w-fit h-fit flex items-center gap-8 max-[512px]:mr-3 max-[512px]:ml-3 max-[486px]:gap-3 max-[486px]:flex-wrap justify-center">
      <UserDetailNavigationBarCard
        onClick={() => {
          navigate("/userDetails");
        }}
        to={"/userDetails"}
        title={"اطلاعات کلی"}
      />
      <UserDetailNavigationBarCard
        onClick={() => {
          navigate("/userDetails/location");
        }}
        to={"/userDetails/location"}
        title={"موقعیت مکانی"}
      />
      <UserDetailNavigationBarCard
        onClick={() => {
          navigate("/userDetails/socialMedia");
        }}
        to={"/userDetails/socialMedia"}
        title={"شبکه اجتماعی"}
      />
    </div>
  );
};

export default UserDetailNavigationBar;
