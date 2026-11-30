import Slider from "@rc-component/slider";
import "@rc-component/slider/assets/index.css";
import { useState } from "react";
const FilterPriceInput = ({
  endPrice,
  setEndPrice,
  startPrice,
  setStartPrice,
  showLess,
}) => {
  const [values, setValues] = useState([startPrice,endPrice]);
  return (
    <div className={`${showLess && "hidden"} w-[calc(100%-16px)] h-fit`}>
      <Slider
      reverse
        range
        min={0}
        max={10000000}
        step={1}
        value={values}
        onChange={(values) => setValues(values)}
        onChangeComplete={(values) => {
          setStartPrice(values[0]);
          setEndPrice(values[1]);
        }}
        styles={{
          rail: {
            backgroundColor: "#A6A6A6",
            height: 3,
          },
          track: {
            backgroundColor: "#008C78",
            height: 3,
          },
          handle: {
            backgroundColor: "#008C78",
            width: 16,
            height: 16,
            border: "none",
            opacity: 1,
            boxShadow: "none",
          },
        }}
      />
    </div>
  );
};

export default FilterPriceInput;
