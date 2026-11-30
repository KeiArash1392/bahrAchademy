import AuthThemeToggle from "./AuthThemeToggle";

const AuthInfoPanel = ({ image, title, description, isTheFormRight }) => {
  return (
    <div
      className={`w-[47%] min-h-[68vh] bg-surface1 rounded-[60px] flex items-center justify-center relative ${isTheFormRight ? "ml-4" : "mr-4"} max-tablet:hidden`}
    >
      <div className="absolute top-15 left-8">
        <AuthThemeToggle />
      </div>

      <div className="w-[89%] h-fit py-8 mt-14 flex justify-center items-center flex-col gap-6">
        <img src={image} className="max-h-[40vh] w-auto object-contain" />
        <h3 className="font-Estedad-VF font-bold text-2xl text-text text-center">
          {title}
        </h3>
        <p className="font-Estedad-VF font-regular text-body-sm text-text2 text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

export default AuthInfoPanel;
