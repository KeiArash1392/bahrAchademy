import { useNavigate } from "react-router";
import introBannerImage from "../../assets/introBannerImage.png";

import MainBanner from "./components/mainBanner/MainBanner";
import IntroLable from "./components/IntroLable";

const IntroBanner = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="h-149.5 bg-surface1 flex justify-center items-center max-[954px]:h-220 max-[690px]:h-260 max-[454px]:h-220">
        <MainBanner
          bannerImage={introBannerImage}
          firstTitle={"یادگیری برنامه‌نویسی با اساتید مجرب، "}
          greenTitle={"مسیر موفقیت"}
          lastTitle={"شما را هموار می‌کند."}
          description={
            "در دوره‌های تخصصی ما، با اساتید حرفه‌ای و با تجربه یادگیری برنامه‌نویسی را آغاز کنید. از مفاهیم پایه تا مهارت‌های پیشرفته، شما را به سطحی می‌رسانیم که آماده ورود به دنیای حرفه‌ای فناوری باشید. با روش‌های مدرن و کارآمد، به سرعت رشد کنید!"
          }
          buttonText={"به جمع حرفه‌ای‌ها بپیوندید"}
          onClickFunction={() => {
            navigate("/register");
          }}
        />
      </div>
      <IntroLable />
    </>
  );
};

export default IntroBanner;
