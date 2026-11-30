import { Link } from "react-router";
import MainLike from "../../../../../shared/components/mainLike/MainLike";
import eyeIcon from "../../../assets/eye.png";
import starIcon from "../../../assets/star.png";
import Titl from "react-parallax-tilt";
import { useState } from "react";
import imageInitialValue from "../../../../../assets/imageInitialValue.png"

const HomeNewsCard = ({ data }) => {
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };
  const {
    id,
    title,
    miniDescribe,
    currentImageAddress,
    newsRate,
    currentView,
    currentUserIsLike,
    newsCatregoryName,
  } = data;
  const [userIsLiked, setUserIsLiked] = useState(currentUserIsLike);
  return (
    <Titl
      className="w-107.75"
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      transitionSpeed={1500}
    >
      <Link to={`/news/${id}`}>
        <div className="w-107.75 h-91.5 relative flex justify-center items-end max-[482px]:w-[90vw] group overflow-hidden rounded-[20px]">
          <img
            src={replaceBaseUrl(currentImageAddress)|| imageInitialValue}
            className="absolute left-0 top-0 rounded-[20px] h-full w-auto group-hover:scale-125"
            onError={(e) => {
              e.target.src = imageInitialValue;
            }}
          />
          <div className="w-full h-full absolute top-0 left-0 bg-[#00000080] rounded-[20px]"></div>
          <MainLike
            userIsLiked={userIsLiked}
            dissLikeLink={`https://fe-api.hexorix.net/News/NewsDissLike/${id}`}
            likeLink={`https://fe-api.hexorix.net/News/NewsLike/${id}`}
          />
          <div className="w-[calc(100%-50px)] h-45 z-40 flex flex-col gap-3">
            <div className="w-fit px-1.5 h-7.5 rounded-[100px] border-2 border-[#008C78] flex justify-center items-center">
              <span className="font-Estedad-VF font-bold text-[14px] text-[#008C78]">
                {newsCatregoryName}
              </span>
            </div>
            <div dir="rtl">
              <h3 className="font-Estedad-VF font-bold text-[16px] text-[#FFFFFF] text-right line-clamp-1">
                {title}
              </h3>
              <p className="font-Estedad-VF font-regular text-[14px] text-[#FFFFFF] line-clamp-3 text-right">
                {miniDescribe}
              </p>
            </div>

            <div className="flex justify-between items-center w-full h-fit mt-auto mb-5">
              <div className="flex gap-2 items-center w-fit h-fit">
                <img src={eyeIcon} className="w-4 h-3.25" />
                <span className="font-Estedad-VF font-regular text-[14px] text-[#848484]">
                  {currentView}
                </span>
              </div>
              <div className="flex gap-2 items-center w-fit h-fit">
                <span className="font-Estedad-VF font-regular text-[14px] text-[#F8BC24] mt-0.75">
                  {Math.floor(newsRate.avg * 10) / 10}
                </span>
                <img src={starIcon} className="w-3.75 h-3.75" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Titl>
  );
};

export default HomeNewsCard;
