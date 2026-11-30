import FilterSearchBox from "../../../../shared/components/filter/components/FilterSearchBox.jsx";
import SortCard from "../../../../shared/components/sortBar/components/SortCard.jsx";
import PrimaryButton from "../../../../shared/components/PrimaryButton.jsx";

const TeacherDetailSortBar = ({
  courseCount,
  setCourseCount,
  searchText,
  setSearchText,
}) => {
  return (
    <div className="w-full h-fit shadow-[0_2px_5px_0_#00000026] rounded-[15px] bg-surface flex justify-center items-center">
      <div className="w-[calc(100%-32px)] h-full py-3.5 flex justify-between items-center max-[1048px]:justify-center max-[1048px]:flex-col">
        <div className="w-fit h-11.5 max-[1048px]:h-29 max-[1048px]:items-center flex gap-6 max-[1048px]:flex-col max-[1048px]:w-full">
          <div className="h-full w-130 max-[1285px]:w-100 max-[1166px]:w-70 max-[1048px]:w-[98%]">
            <FilterSearchBox
              withOutEffect={true}
              searchText={searchText}
              setSearchText={setSearchText}
            />
          </div>
          <SortCard
            title={"تعداد نمایش"}
            courseCount={courseCount}
            setCourseCount={setCourseCount}
            withOutEffects={true}
          />
        </div>
        <div className="max-[1048px]:mt-6">
          <PrimaryButton
            width={"125px"}
            height={"46px"}
            rounded={15}
            fontWidth={400}
            type={"submit"}
            innerHtml={"جستجو"}
            marginTop={"0px"}
          />
        </div>
      </div>
    </div>
  );
};

export default TeacherDetailSortBar;
