import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CourseDetailInformationCard = ({ title, icon, value = undefined }) => {
  return (
    <div className="w-46.5 h-20.25 rounded-[20px] bg-surface flex justify-center items-center">
      <div className="w-fit h-fit flex flex-col justify-center items-center gap-0.5">
        <h3 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
          {title}
        </h3>
        <div className="flex items-center gap-2">
          <img src={icon} className="w-4 h-auto dark:brightness-650" />
          {value ? (
            <span className="font-Estedad-VF font-regular text-text2 text-[16px]">
              {value}
            </span>
          ) : (
            <div style={{ width: "45px", height: "fit-content" }}>
              <Skeleton
                count={1}
                width="100%"
                height={"20px"}
                borderRadius={"20px"}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetailInformationCard;
