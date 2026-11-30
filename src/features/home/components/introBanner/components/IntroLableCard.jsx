const IntroLableCard = ({ title, amount, notLeftBorder = false }) => {
  return (
    <div
      className={`${notLeftBorder ? "" : "border-l-2 border-[#FFFFFF]"} flex items-center gap-5 max-[1426px]:px-5 px-14 h-16 max-[1000px]:gap-1.5}`}
    >
      <span className="text-text1 font-Estedad-VF font-regular text-[24px] py-7">
        {title}
      </span>
      <span className="text-text1 font-Estedad-VF font-bold text-[48px] max-[1156px]:text-[30px]">
        {amount}
      </span>
    </div>
  );
};

export default IntroLableCard;
