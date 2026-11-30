import { Link } from "react-router";
import categoryIcon from "./assets/category.png";
import starIcon from "./assets/star.png";
import eyeIcon from "./assets/eye.png";
import calenderIcon from "./assets/calender.png";
import Titl from "react-parallax-tilt";
import MainLike from "../mainLike/MainLike";
import imageInitialValue from "../../../assets/imageInitialValue.png";

const MainNewsCard = ({ data, normalSort = true }) => {
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };
  const dateAndTime = new Date(data.updateDate);

  const date = dateAndTime.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
    numberingSystem: "latn",
  });
  return (
    <Titl
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      perspective={1000}
      transitionSpeed={1500}
      style={{ width: normalSort ? "350px" : "100%" }}
    >
      <Link
        to={`/news/${data.id}`}
        style={{ width: normalSort ? "350px" : "100%" }}
      >
        <div
          className={`border border-transparent rounded-[20px] relative group max-[435px]:w-[calc(100vw-90px)] ${normalSort ? "flex flex-col" : "flex flex-row-reverse"}`}
        >
          <MainLike
            userIsLiked={data.currentUserIsLike}
            likeLink={`https://fe-api.hexorix.net/News/NewsLike/${data.id}`}
            dissLikeLink={`https://fe-api.hexorix.net/News/NewsDissLike/${data.id}`}
          />
          <div className={`${normalSort ? "min-w-full h-64.75 absolute top-0 left-0 z-10 rounded-t-[20px] overflow-hidden" : "hidden"}`}>
            <img
            src={replaceBaseUrl(data.currentImageAddress) || imageInitialValue}
            className={`${normalSort ? "min-w-full h-64.75 absolute top-0 left-0 z-10 group-hover:scale-115 rounded-t-[20px]" : "hidden"}`}
            onError={(e) => {
              e.target.src = imageInitialValue;
            }}
          />
          </div>
          
          <div
            className={`bg-surface w-full h-54.25 rounded-[20px] z-50 flex justify-center items-center ${normalSort ? "mt-53.75" : ""}`}
          >
            <div
              className={`${normalSort ? "w-full h-full flex justify-center items-center" : "flex justify-center h-full gap-6 w-full items-center flex-row-reverse"}`}
            >
              <div
                className={`${normalSort ? "hidden" : "mr-3 h-50 rounded-xl w-84.25 shrink-0 overflow-hidden"}`}
              >
                <img
                  src={
                    replaceBaseUrl(data.currentImageAddress) ||
                    imageInitialValue
                  }
                  className={`${normalSort ? "hidden" : "mr-3 h-50 rounded-xl w-84.25 shrink-0 group-hover:scale-115"} z-20 max-[540px]:hidden`}
                  onError={(e) => {
                    e.target.src = imageInitialValue;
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
                    {data.title}
                  </h3>
                  <p
                    className="font-Estedad-VF font-regular text-[14px] text-text2 line-clamp-2 text-right mt-2.5"
                    dir="rtl"
                  >
                    {data.miniDescribe}
                  </p>
                </div>
                <div className={`${normalSort ? "" : "mb-5"} w-full`}>
                  <div className="flex w-full justify-between items-center mb-3 flex-row-reverse">
                    <div className="flex gap-1 items-center">
                      <h1 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                        {data.newsCatregoryName}
                      </h1>
                      <img src={categoryIcon} className="w-3 h-3" />
                    </div>

                    <div className="flex gap-1 items-center">
                      <h1 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                        {data.currentView}
                      </h1>
                      <img src={eyeIcon} className="w-3 h-2.5" />
                    </div>
                  </div>

                  <div className="w-full flex justify-between items-center">
                    <div className="flex items-center gap-1">
                      <img src={starIcon} className="w-3.5 h-3.5" />
                      <span className="font-Estedad-VF font-regular text-[14px] text-[#F8BC24]">
                        {(
                          Math.round(Number(data.newsRate.avg) * 10) / 10
                        ).toLocaleString("en-US")}
                      </span>
                    </div>
                    <div className="flex gap-1 items-center">
                      <h1 className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                        {date}
                      </h1>
                      <img src={calenderIcon} className="w-2.5 h-2.75" />
                    </div>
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

export default MainNewsCard;
