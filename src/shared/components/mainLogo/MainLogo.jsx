import mainLogoImage from "./assets/mainLogo.png";

const MainLogo = ({ blueText = false }) => {
  return (
    <div className="flex justify-center items-center gap-4">
      <img src={mainLogoImage} className="w-11.5 h-11.5" />
      <h3
        className={`font-Estedad-VF font-bold text-[24px] ${blueText ? "text-text" : "text-text2"} max-[545px]:hidden`}
      >
        آکادمی بحر
      </h3>
    </div>
  );
};

export default MainLogo;
