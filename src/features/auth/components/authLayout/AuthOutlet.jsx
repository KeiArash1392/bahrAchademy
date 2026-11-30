import AuthBackButton from "./AuthBackButton";
import AuthThemeToggle from "./AuthThemeToggle";

const AuthOutlet = ({ isTheFormRight, children, isBackButtonGoHome, back }) => {
  return (
    <div
      className={`flex items-center justify-center w-[calc(100%-47%-16px)] max-tablet:w-[calc(100%-16px)] rounded-[60px] relative ${isTheFormRight ? "" : "order-1"}`}
    >
      <AuthBackButton isBackButtonGoHome={isBackButtonGoHome} back={back} />
      <div className="hidden max-tablet:block absolute left-22 top-15 max-tablet:left-[50px] max-mobile:left-[30px] max-laptop:top-6 max-laptop:left-10 max-mobile:top-3">
        <AuthThemeToggle/>
      </div>
      {children}
    </div>
  );
};

export default AuthOutlet;
