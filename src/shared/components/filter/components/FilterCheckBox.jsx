import { useState } from "react";
import CheckBoxCard from "./CheckBoxCard";

const FilterCheckBox = ({
  setParameterId,
  parameter,
  showLess,
  parameterId,
  radioName,
  notRadio,
}) => {
  const [isShowMore, setIsShowMore] = useState(false);
  return (
    <>
      <div
        className={`${showLess ? "hidden" : "flex"} w-full h-fit flex-col justify-center items-start gap-3.5`}
      >
        {parameter.slice(0, isShowMore ? parameter.length : 3).map((items) => (
          <CheckBoxCard
            id={items?.id}
            name={items?.name ? items?.name : null}
            radioName={radioName}
            setParameterId={setParameterId}
            parameterId={parameterId}
            notRadio={notRadio}
          />
        ))}
      </div>
      <div
        className={`font-Estedad-VF font-regular text-[14px] text-text3 w-full ${showLess ? "hidden" : "block"} `}
      >
        <span
          onClick={() => {
            setIsShowMore(!isShowMore);
          }}
        >
          {isShowMore ? "+ نمایش کمتر" : "+ نمایش بیشتر"}
        </span>
      </div>
    </>
  );
};

export default FilterCheckBox;
