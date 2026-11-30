import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MainDetailCardLable = ({ icon, title, value = undefined }) => {
  return (
    <div className="w-full h-fit flex justify-between items-center mt-4">
      <div className="w-fit h-fit flex items-center justify-center gap-2.5">
        <img src={icon} className="w-5 h-auto dark:brightness-600" />
        <h3 className="font-Estedad-VF font-regular text-[16px] text-text2">
          {title}
        </h3>
      </div>
      {value ? (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          {value}
        </span>
      ) : (
        <div style={{ width: "80px", height: "fit-content" }}>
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

export default MainDetailCardLable;
