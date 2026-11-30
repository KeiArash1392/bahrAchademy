import { Link } from "react-router";
import hatIcon from "./assets/hat.png";
import categoryIcon from "./assets/category.png";
import starIcon from "./assets/star.png";

import MainLike from "../mainLike/MainLike";
import MainPrice from "../mainPrice/MainPrice";
import Titl from "react-parallax-tilt";
import initialValueImage from "../../../assets/imageInitialValue.png";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MainCourseCard = ({ data = {}, normalSort = true }) => {
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };
  const {
    imageAddress,
    courseId,
    userIsLiked,
    title,
    miniDescribe,
    levelName,
    teacherName,
    courseRate,
    cost,
  } = data;

  return (
    <Titl
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      transitionSpeed={1500}
      style={{ width: normalSort ? "350px" : "100%" }}
    >
      <Link
        to={`/course/${courseId}`}
        style={{ width: normalSort ? "350px" : "100%" }}
      >
        <div
          className={`border border-transparent rounded-[20px] overflow-hidden relative max-[435px]:w-[calc(100vw-90px)] group ${normalSort ? "flex flex-col" : "flex flex-row-reverse"}`}
        >
          <MainLike
            userIsLiked={userIsLiked}
            likeLink={`https://fe-api.hexorix.net/Course/AddCourseLike?CourseId=${courseId}`}
            dissLikeLink={`https://fe-api.hexorix.net/Course/AddCourseDissLike?CourseId=${courseId}`}
          />
          <img
            src={replaceBaseUrl(imageAddress) || initialValueImage}
            className={`${normalSort ? "min-w-full h-64.75 absolute top-0 left-0 z-10 rounded-t-[20px] group-hover:scale-115" : "hidden"}`}
            onError={(e) => {
              e.target.src = initialValueImage;
            }}
          />
          <div
            className={`bg-surface w-full h-54.25 rounded-[20px] z-50 flex justify-center items-center ${normalSort ? "mt-53.75" : ""}`}
          >
            <div
              className={`${normalSort ? "w-full h-full flex justify-center items-center" : "flex justify-center h-full gap-6 w-full items-center flex-row-reverse"}`}
            >
              <div
                className={`${normalSort ? "hidden" : "mr-3 w-84.25 h-50 rounded-xl shrink-0 overflow-hidden"}`}
              >
                <img
                  src={replaceBaseUrl(data.imageAddress) || initialValueImage}
                  className={`${normalSort ? "hidden" : "mr-3 w-84.25 h-50 rounded-xl shrink-0"} group-hover:scale-115 z-20 max-[540px]:hidden`}
                  onError={(e) => {
                    e.target.src = initialValueImage;
                  }}
                />
              </div>

              <div
                className={`${normalSort ? "" : "ml-4"} w-[calc(100%-30px)] h-[calc(100%-35px)] flex flex-col items-end justify-between max-[540px]:mr-3`}
              >
                <div className="w-[95%]">
                  <h3
                    className="font-Estedad-VF font-bold text-[16px] text-text2 text-right"
                    dir="rtl"
                  >
                    {title}
                  </h3>
                  <p
                    className="font-Estedad-VF font-regular text-[14px] text-text2 line-clamp-2 text-right mt-2.5"
                    dir="rtl"
                  >
                    {miniDescribe}
                  </p>
                </div>
                <div className="w-full">
                  <div className="flex w-full justify-between items-center mb-3">
                    <div className="flex gap-1 items-center">
                      <h1 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                        {levelName}
                      </h1>
                      <img src={categoryIcon} className="w-3 h-3" />
                    </div>

                    <div className="flex gap-1 items-center">
                      <h1 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                        {teacherName}
                      </h1>
                      <img src={hatIcon} className="w-3.5 h-2.5" />
                    </div>
                  </div>

                  <div className="w-full flex justify-between items-center">
                    <div className="flex items-center gap-1 justify-center">
                      <img src={starIcon} className="w-3.5 h-3.5" />
                      {courseRate?.avg ? (
                        <span className="font-Estedad-VF font-regular text-[14px] text-[#F8BC24]">
                          {(
                            Math.round(Number(courseRate?.avg) * 10) / 10
                          ).toLocaleString("en-US")}
                        </span>
                      ) : (
                        <div
                          style={{
                            width: "50px",
                            height: "fit-content",
                          }}
                        >
                          <Skeleton
                            count={1}
                            width="100%"
                            height={"15px"}
                            borderRadius={"20px"}
                          />
                        </div>
                      )}
                    </div>
                    <MainPrice cost={cost} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Titl>
  );
};

export default MainCourseCard;
