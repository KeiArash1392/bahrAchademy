import teacherInitialValue from "../../../../assets/imageInitialValue.png";
const NewsAuthorCard = ({ data = undefined }) => {
  return (
    <div className="w-full h-67.25 shadow-[0_2px_5px_0_#00000026] rounded-[25px] bg-surface flex justify-center items-center">
      <div className="w-fit h-[calc(100%-32px)] flex flex-col justify-center items-center gap-1.5">
          <img
            className="w-42 h-42 max-[305px]:w-30 max-[305px]:h-30 rounded-full"
            src={teacherInitialValue}
          />

        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-2">
          نویسنده :
        </span>
        <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">
          ناشناس
        </h3>
      </div>
    </div>
  );
};

export default NewsAuthorCard;
