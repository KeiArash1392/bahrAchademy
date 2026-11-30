import FilterCheckBox from "./FilterCheckBox";
import FilterTitle from "./FilterTitle";
import { useState } from "react";

const FilterCheckBoxCard = ({
  title,
  setParameterId,
  parameter,
  parameterId,
  radioName,
  notRadio = false,
}) => {
  const [showLess, setShowLess] = useState(false);
  return (
    <div
      className={`w-full bg-surface shadow-[0_2px_5px_0_#00000026] rounded-[15px] flex flex-col justify-center items-center ${showLess ? "h-20" : "h-fit py-5"}`}
    >
      <div
        className={`w-[calc(100%-35px)] h-fit flex flex-col items-center ${showLess ? "" : "gap-5"} overflow-hidden`}
      >
        <div
          className={`w-full`}
          onClick={() => {
            setShowLess(!showLess);
          }}
        >
          <FilterTitle title={title} showLess={showLess} />
        </div>
        <FilterCheckBox
          setParameterId={setParameterId}
          parameter={parameter}
          showLess={showLess}
          parameterId={parameterId}
          radioName={radioName}
          notRadio={notRadio}
        />
      </div>
    </div>
  );
};

export default FilterCheckBoxCard;
