import FilterSearchBox from "../../../../shared/components/filter/components/FilterSearchBox.jsx";
import SortCard from "../../../../shared/components/sortBar/components/SortCard.jsx";
import PrimaryButton from "../../../../shared/components/PrimaryButton.jsx";

const TeacherSortBar = ({
  teacherCount,
  setTeacherCount,
  searchText,
  setSearchText,
  placeHolder,
}) => {
  return (
    <div className="w-full h-fit shadow-[0_2px_5px_0_#00000026] rounded-[15px] bg-surface flex justify-center items-center">
      <div className="w-[calc(100%-32px)] h-full py-3.5 flex justify-between items-center max-[870px]:justify-center max-[870px]:flex-col">
        <div className="w-fit h-11.5 max-[870px]:h-29 max-[870px]:items-center flex gap-6 max-[870px]:flex-col max-[870px]:w-full">
          <div className="h-full w-161.75 max-[1125px]:w-120 max-[995px]:w-80 max-[870px]:w-[98%]">
            <FilterSearchBox
              withOutEffect={true}
              searchText={searchText}
              setSearchText={setSearchText}
            />
          </div>
          <SortCard
            title={"تعداد نمایش"}
            courseCount={teacherCount}
            setCourseCount={setTeacherCount}
            withOutEffects={true}
          />
        </div>
        <div className="max-[870px]:mt-6">
          <PrimaryButton
            width={"125px"}
            height={"46px"}
            rounded={15}
            fontWidth={400}
            type={"submit"}
            innerHtml={placeHolder}
            marginTop={"0px"}
          />
        </div>
      </div>
    </div>
  );
};

export default TeacherSortBar;
