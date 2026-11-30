import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MainPrice = ({ cost, bold = false }) => {
  return (
    <div className="flex-col flex text-right" dir="rtl">
      <span
        className={`font-Estedad-VF font-regular ${bold ? "text-[14px] h-4" : "text-[12px] h-3.25"} text-text2`}
      >
        قیمت
      </span>
      {cost ? (
        <div
          className={`flex gap-1 font-Estedad-VF font-bold ${bold ? "text-[18px]" : "text-[16px]"} text-text3`}
        >
          <span>{Number(cost).toLocaleString("en-US")}</span>
          تومان
        </div>
      ) : (
        <div style={{ width: "150px", height: "fit-content" }}>
          <Skeleton
            count={1}
            width="100%"
            height={"20px"}
            borderRadius={"20px"}
          />
        </div>
      )}
    </div>
  );
};

export default MainPrice;
