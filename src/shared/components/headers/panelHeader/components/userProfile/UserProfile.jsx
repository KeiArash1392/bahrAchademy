import profileInitialValue from "../../../../../../assets/imageInitialValue.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const UserProfile = ({ profile, name= undefined }) => {
  return (
    <div className="w-fit h-fit flex items-center gap-3 justify-center">
      <img
        src={profile || profileInitialValue}
        onError={(e) => {
          e.currentTarget.onerror = false;
          e.currentTarget.src = profileInitialValue;
        }}
        className="w-14 h-14 rounded-full"
      />
      {name ? (
        <h3 className="text-text8 text-[20px] font-Estedad-VF font-regular">
          {name}
        </h3>
      ) : (
        <div
          style={{ width: "150px", height: "fit-content", marginTop: "10px" }}
        >
          <Skeleton
            count={1}
            width="100%"
            height={"25px"}
            borderRadius={"20px"}
          />
        </div>
      )}
    </div>
  );
};

export default UserProfile;
