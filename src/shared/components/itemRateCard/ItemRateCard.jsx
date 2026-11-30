import Star5 from "./components/Star5";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ItemRateCard = ({ rate = undefined, title }) => {
  return (
    <div className="w-full h-29.25 bg-surface shadow-[0_2px_5px_0_#00000026] rounded-[25px] flex justify-center items-center">
      <div className="w-[calc(100%-32px)] h-[calc(100%-45px)] flex flex-col justify-between max-[347px]:items-center">
        <div className="w-full flex justify-start max-[347px]:justify-center">
          <h3 className="font-Estedad-VF font-bold text-[18px] text-text2 text-center">
            {title}
          </h3>
        </div>

        <div className="w-full h-fit flex justify-between items-center max-[347px]:w-fit">
          <Star5 rate={rate} />
          {rate ? (
            <span className="font-Estedad-VF font-regular text-[16px] text-text-muted max-[347px]:hidden">
              {Math.round(Number(rate) * 2) / 2 + " امتیاز"}
            </span>
          ) : (
            <div style={{ width: "80px", height: "fit-content" }}>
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

export default ItemRateCard;
