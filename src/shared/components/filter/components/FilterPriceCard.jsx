import FilterPriceInput from "./FilterPriceInput";
import FilterTitle from "./FilterTitle";
import { useState } from "react";

const FilterPriceCard = ({
  endPrice,
  setEndPrice,
  startPrice,
  setStartPrice,
  title,
}) => {
  const [showLess, setShowLess] = useState(false);
  return (
    <div
      className={`w-full bg-surface shadow-[0_2px_5px_0_#00000026] rounded-[15px] flex flex-col justify-center items-center ${showLess ? "h-20" : "h-fit py-5"}`}
    >
      <div
        className={`w-[calc(100%-35px)] h-fit flex flex-col items-center ${showLess ? "" : "gap-2"} overflow-hidden`}
      >
        <div
          className={`w-full`}
          onClick={() => {
            setShowLess(!showLess);
          }}
        >
          <FilterTitle title={title} showLess={showLess} />
        </div>
        <div
          className={`w-full h-fit ${showLess ? "" : "py-2"} flex justify-center flex-col items-center`}
        >
          <FilterPriceInput
            startPrice={startPrice}
            setStartPrice={setStartPrice}
            endPrice={endPrice}
            setEndPrice={setEndPrice}
            showLess={showLess}
          />
          <div className={`mt-1 w-full justify-between items-center ${showLess ? "hidden" : "flex"}`}>
            <span className="text-text2 font-Estedad-VF font-regular text-[12px]">
              {startPrice.toLocaleString("en-US")}
            </span>
            <span className="text-text2 font-Estedad-VF font-regular text-[12px]">
              {endPrice.toLocaleString("en-US")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPriceCard;
