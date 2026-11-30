import AuthInfoPanel from "../components/authLayout/AuthInfoPanel";
import AuthOutlet from "../components/authLayout/AuthOutlet";

const AuthLayout = ({
  image,
  title,
  description,
  back,
  isBackButtonGoHome,
  isTheFormRight = true,
  children,
}) => {
  return (
    <div className="w-[86%] min-h-[68vh] h-auto py-4 bg-surface rounded-[60px] shadow-[2px_4px_8px_0_rgba(0,0,0,0.15)] flex items-stretch justify-center">


      <AuthOutlet children={children} isTheFormRight={isTheFormRight} back={back} isBackButtonGoHome={isBackButtonGoHome} />


      <AuthInfoPanel
        image={image}
        title={title}
        description={description}
        isTheFormRight={isTheFormRight}
      />


    </div>
  );
};

export default AuthLayout;
