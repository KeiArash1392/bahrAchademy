import leftTopArrowIcon from "../../../../assets/leftTopArrow.png";
const MainBanner = ({
  bannerImage,
  firstTitle,
  greenTitle,
  lastTitle,
  description,
  buttonText,
  onClickFunction,
  imageWidth = "500",
  imageHeight = "auto",
}) => {
  return (
    <div className="w-[calc(100%-100px)] h-fit flex justify-between items-center mt-19 max-[954px]:mt-8 max-[954px]:flex-col">
      <div className="w-146.25 h-fit flex flex-col gap-7 ml-7 max-[954px]:order-2 max-[954px]:w-auto max-[458px]:items-center max-[458px]:ml-0">
        <h1 className="font-Estedad-VF font-bold text-[36px] text-text2 leading-16 max-[458px]:text-[30px] max-[458px]:text-center">
          {firstTitle}
          <span className="text-text3">{greenTitle}</span> {lastTitle}
        </h1>
        <p className="font-Estedad-VF font-regular text-text5 text-[16px] leading-7 max-[458px]:hidden">
          {description}
        </p>
        <button
          className={`w-63.25 h-11.5 bg-surface4 rounded-[50px] gap-3.5 items-center justify-center ${localStorage.getItem("token") ? "hidden" : "flex"}`}
          onClick={onClickFunction}
        >
          <h1 className="font-Estedad-VF font-bold text-[16px] text-text1">
            {buttonText}
          </h1>
          <img src={leftTopArrowIcon} className="w-3.75 h-4.25" />
        </button>
      </div>
      <img
        src={bannerImage}
        className={`h-${imageHeight} max-[1054px]:w-[40vw] max-[954px]:order-1 max-[458px]:w-[70vw]`}
        style={{ width: imageWidth + "px" }}
      />
    </div>
  );
};

export default MainBanner;
