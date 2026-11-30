import rightArrow from "../assets/rightArrow.png";
import leftArrow from "../assets/leftArrow.png";

const PageNumberBar = ({ pageNumber, setPageNumber, pageAmount }) => {
  const numberList = Array.from({ length: pageAmount }, (_, index) => {
    const number = index + 1;
    return { number, isActive: number === pageNumber };
  });
  return (
    <div className="w-fit h-fit flex gap-4 flex-row-reverse mt-4 mb-40 flex-wrap max-[540px]:flex-col items-center justify-center">
      <div className="w-fit h-fit flex gap-4 flex-row-reverse items-center justify-center">
        <div
          className="w-12.5 h-12.5 rounded-[15px] bg-background1 shadow-[0_0_5px_0_#00000026] flex justify-center items-center"
          onClick={() =>
            setPageNumber(pageNumber == 1 ? pageAmount : pageNumber - 1)
          }
        >
          <img src={rightArrow} className="w-2.5 h-4.5 dark:brightness-600" />
        </div>
        <div
          className="w-12.5 h-12.5 rounded-[15px] bg-background1 shadow-[0_0_5px_0_#00000026] hidden justify-center items-center max-[540px]:flex"
          onClick={() =>
            setPageNumber(pageNumber == pageAmount ? 1 : pageNumber + 1)
          }
        >
          <img src={leftArrow} className="w-2.5 h-4.5 dark:brightness-600" />
        </div>
      </div>

      <div className="w-fit h-fit flex gap-4 flex-row-reverse items-center justify-center max-[540px]:flex-wrap">
        {numberList.map((item) => (
          <div
            className={`w-12.5 h-12.5 rounded-[15px] shadow-[0_0_5px_0_#00000026] flex justify-center items-center`}
            style={{
              backgroundColor: item.isActive
                ? "#008C78"
                : "var(--color-background1)",
            }}
            onClick={() => setPageNumber(item.number)}
          >
            <span
              className="font-Estedad-VF font-regular text-[18px] text-text2"
              style={{
                color: item.isActive
                  ? "var(--color-text1)"
                  : "var(--color-text2)",
              }}
            >
              {item.number}
            </span>
          </div>
        ))}
      </div>
      <div
        className="w-12.5 h-12.5 rounded-[15px] bg-background1 shadow-[0_0_5px_0_#00000026] flex justify-center items-center max-[540px]:hidden"
        onClick={() =>
          setPageNumber(pageNumber == pageAmount ? 1 : pageNumber + 1)
        }
      >
        <img src={leftArrow} className="w-2.5 h-4.5 dark:brightness-600" />
      </div>
    </div>
  );
};

export default PageNumberBar;
