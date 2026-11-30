import bottomArrowIcon from "../assets/bottomArrow.png";
import { useState, useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";
const SortCard = ({
  title,
  setCourseCount,
  courseCount,
  newestSort,
  setNewestSort,
  withOutEffects = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [numbersArray, setNumbersArray] = useState(
    Array.from({ length: 50 }, (_, i) => i + 1),
  );
  const handleCountClick = () => {
    setIsOpen(!isOpen);
  };
  const handleNewestClick = () => {
    setNewestSort(!newestSort);
  };
  const ref = useRef(null);
  useOnClickOutside(ref, () => setIsOpen(false));
  return (
    <div
      className={`${
        courseCount
          ? courseCount !== 12
            ? "border border-[#008C78]"
            : "border border-[#EAEAEA]"
          : newestSort
            ? "border border-[#008C78]"
            : "border border-[#EAEAEA]"
      } w-fit px-4 ${withOutEffects ? "h-full" : "h-10"} rounded-[15px] flex items-center justify-center gap-1.5 relative`}
      onClick={courseCount ? handleCountClick : handleNewestClick}
    >
      <h3 className="font-Estedad-VF font-regular text-[14px] text-text-muted">
        {title}
      </h3>
      <img src={bottomArrowIcon} className="w-2.5 h-1.5" />
      {courseCount && (
        <div
          ref={ref}
          className={`absolute top-0 left-0 w-full ${isOpen ? "h-30" : "h-0"} overflow-scroll scrollbar-none transition-all duration-300 bg-white rounded-[15px] shadow-[0_0_5px_0_#00000026]`}
        >
          <div
            className={`w-full h-fit flex flex-col justify-center items-center gap-0.5 bg-surface`}
          >
            {numbersArray.map((item) => (
              <div
                key={item}
                onClick={() => {
                  setCourseCount(item);
                }}
                className="w-full h-10 rounded-[15px] border border-border flex items-center justify-center z-20 bg-surface"
              >
                <span className="font-Estedad-VF font-regular text-[14px] text-text-muted">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortCard;
