import { useState } from "react";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import leftArrowIcon from "./assets/leftArrow.png";
import mainLeftArrow from "./assets/mainLeftArrow.png";
import mainRightArrow from "./assets/mainRightArrow.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import "swiper/css";
import "swiper/css/free-mode";

const Slider = ({
  seeAllTitle,
  seeAllLink,
  data = Array.from({ length: 10 }),
  card,
  idName,
  title,
  height="434px",
}) => {
  const [swiper, setSwiper] = useState(null);
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateEdges = (x) => {
    setIsStart(x.isBeginning);
    setIsEnd(x.isEnd);
  };
  return (
    <div className="w-full">
      <div
        className={`flex justify-between max-[286px]:justify-center ${title && "flex-row-reverse"}`}
      >
        <div
          className={`flex items-center gap-2 max-[286px]:hidden ${title && "ml-8"}`}
        >
          <div
            className="w-8.5 h-8.5 rounded-full bg-transparent justify-center items-center flex mr-8"
            onClick={() => swiper?.slideNext()}
            disabled={isEnd}
          >
            <img src={mainRightArrow} className="w-4.75 h-4" />
          </div>
          <div
            className="w-8.5 h-8.5 rounded-full bg-[#008C78] flex justify-center items-center"
            onClick={() => swiper?.slidePrev()}
            disabled={isStart}
          >
            <img src={mainLeftArrow} className="w-4.75 h-4" />
          </div>
        </div>

        <Link
          className={`gap-2 ml-8 items-center max-[286px]:ml-0 ${title ? "hidden" : "flex"}`}
          to={seeAllLink}
        >
          <h1 className="text-text-muted text-[14px] font-regular font-Estedad-VF">
            {seeAllTitle}
          </h1>
          <img src={leftArrowIcon} className="w-1.75 h-3" />
        </Link>
        <h3
          className={`max-[286px]:mx-0 ${title ? "block mr-8" : "hidden ml-8"} font-Estedad-VF font-bold text-[24px] text-[#008C78]`}
        >
          {title}
        </h3>
      </div>
      <Swiper
        dir="ltr"
        modules={[FreeMode]}
        freeMode
        grabCursor
        slidesPerView={"auto"}
        spaceBetween={24}
        onSwiper={(x) => {
          setSwiper(x);
          updateEdges(x);
        }}
        onSlideChange={updateEdges}
        onReachEnd={updateEdges}
        onReachBeginning={updateEdges}
        slidesOffsetBefore={40}
        className="mt-10"
      >
        {data?.map((item) => (
          <SwiperSlide
            key={item?.[idName]}
            style={{ width: "350px", height: "fit-content"}}
          >
            {item ? (
              card(item)
            ) : (
              <div style={{ width: "350px", height: "fit-content" }}>
                <Skeleton count={1} width="100%" height={height} borderRadius={"20px"} />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
