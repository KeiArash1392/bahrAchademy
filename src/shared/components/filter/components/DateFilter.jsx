import { useState } from "react";
import DateInput from "./DateInput";
import FilterTitle from "./FilterTitle";

const DateFilter = ({
  title,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) => {
  const [showLess, setShowLess] = useState(false);
  return (
    <div
      className={`w-full bg-surface shadow-[0_2px_5px_0_#00000026] rounded-[15px] flex flex-col justify-center items-center ${showLess ? "h-20" : "h-65.25"}`}
    >
      <div className={`w-[calc(100%-35px)] h-fit flex flex-col items-center ${showLess ? "" : "gap-4"} overflow-hidden`}>
        <div
          className={`w-full`}
          onClick={() => {
            setShowLess(!showLess);
          }}
        >
          <FilterTitle title={title} showLess={showLess} />
        </div>

        <div className={`${showLess ? "h-0" : "h-fit"} w-full`}>
          <DateInput
            title={"شروع"}
            startDate={startDate}
            setStartDate={setStartDate}
          />
          <DateInput
            title={"پایان"}
            endDate={endDate}
            setEndDate={setEndDate}
          />
        </div>
      </div>
    </div>
  );
};

export default DateFilter;
