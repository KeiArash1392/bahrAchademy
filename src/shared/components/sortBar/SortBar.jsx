import SortCard from "./components/SortCard";
import firstSortIcon from "./assets/firstSort.png";
import secondSortIcon from "./assets/secondSort.png";

const SortBar = ({ showSortOnChange, showSortNormal, setCourseCount, courseCount, newestSort, setNewestSort }) => {
  return (
    <div className="w-full h-18 flex justify-between items-center bg-surface rounded-[15px] shadow-[0_0_5px_0_#00000026] max-[500px]:flex-col-reverse max-[500px]:gap-4 max-[500px]:h-fit max-[500px]:py-4">
      <div className="mr-4 flex items-center gap-3 max-[500px]:mr-0 max-[372px]:mx-2.5 max-[372px]:flex-col">
        <span className="text-text2 font-Estedad-VF font-regular text-[16px] max-[656px]:hidden">
          مرتب سازی بر اساس :
        </span>
        <SortCard title={"جدید ترین ها"} newestSort={newestSort} setNewestSort={setNewestSort} />
        <SortCard title={"تعداد نمایش"} courseCount={courseCount} setCourseCount={setCourseCount} />
      </div>
      <div className="ml-4 max-[500px]:ml-0 gap-4.5 flex items-center justify-center">
        <div
          className={`w-10 h-10 flex justify-center items-center ${showSortNormal ? "border-2 border-[#A6A6A6]" : "bg-[#008C78]"} rounded-full`}
          onClick={showSortOnChange}
        >
          <img src={secondSortIcon} className={`${showSortNormal ? "" : "brightness-150"} w-5.75 h-5`} />
        </div>
        <div
          className={`w-10 h-10 flex justify-center items-center rounded-full ${showSortNormal ? "bg-[#008C78]" : "border-2 border-[#A6A6A6]"}`}
          onClick={showSortOnChange}
        >
          <img src={firstSortIcon} className={`w-5.75 h-5 ${showSortNormal ? "" : "brightness-60"}`} />
        </div>
      </div>
    </div>
  );
};

export default SortBar;
