import { Link } from "react-router";
import inIcon from "./assets/in.png";
import Titl from "react-parallax-tilt";
import imageInitialValue from "../../../assets/imageInitialValue.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MainTeacherCard = ({ data, newWidth = false, isLoading }) => {
  const {
    courseCounts = 0,
    fullName,
    teacherId,
    linkdinProfileLink,
    pictureAddress,
  } = data;
  return (
    <Titl
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      transitionSpeed={1500}
      className={`${newWidth && "w-78.75"} w-full`}
    >
      <Link to={`/teachers/${teacherId}`} className="w-full">
        <div
          className={`border bg-surface h-86.5 border-transparent rounded-[20px] relative max-[435px]:w-[calc(100vw-80px)] mx-auto hover:shadow-[0_2px_5px_0_#00000040] flex flex-col justify-center items-center ${newWidth && "w-78.75"} group`}
        >
          <div
            className={`${newWidth ? "w-70.5" : "w-78.25"} h-45.75 rounded-[20px] overflow-hidden flex justify-center`}
          >
            <img
              src={pictureAddress || imageInitialValue}
              className={`${newWidth ? "w-70.5" : "w-78.25"} h-45.75 max-[435px]:w-[calc(100%-40px)] max-[386px]:w-[calc(100%-100px)] rounded-[20px] group-hover:scale-110`}
              onError={(e) => {
                e.target.src = imageInitialValue;
              }}
            />
          </div>
          {isLoading ? (
            <div style={{ width: "150px", height: "fit-content", marginTop:"10px" }}>
              <Skeleton
                count={1}
                width="100%"
                height={"25px"}
                borderRadius={"20px"}
              />
            </div>
          ) : (
            <h3 className="font-Estedad-VF font-bold text-[16px] text-text2 mt-2.5">
              {fullName}
            </h3>
          )}

          <div
            className="flex justify-center items-center gap-1.5 mt-2"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = linkdinProfileLink;
            }}
          >
            <div className="font-Estedad-VF font-regular text-[12px] text-[#008C78]">
              پروفایل لیندکین
            </div>
            <img src={inIcon} className="w-3.5 h-3.5" />
          </div>
          <div className="h-11 mt-4 flex ">
            <div className="h-full pr-6 flex flex-col gap-1 items-center">
              <span className="font-Estedad-VF font-regular text-[14px] text-text2">
                {3}
              </span>
              <div className="font-Estedad-VF font-regular text-[14px] text-text-muted">
                مقالات
              </div>
            </div>

            <div className="h-full border-l border-[#EAEAEA] pl-6 flex flex-col gap-1 items-center">
              <span className="font-Estedad-VF font-regular text-[14px] text-text2">
                {courseCounts}
              </span>
              <div className="font-Estedad-VF font-regular text-[14px] text-text-muted">
                دوره ها
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Titl>
  );
};

export default MainTeacherCard;
