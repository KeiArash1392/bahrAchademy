import SecondMainBanner from "./components/SecondMainBanner";
import { useNavigate } from "react-router";
import secondBannerImage from "../../assets/secondBannerImage.png";
const SecondBanner = () => {
  const navigate = useNavigate();
  return (
    <div className="h-150 bg-transparent flex justify-center items-center max-[954px]:h-220 max-[690px]:h-260 max-[454px]:h-220">
      <SecondMainBanner
        bannerImage={secondBannerImage}
        firstTitle={"تجربه‌ات رو آموزش بده، تأثیر بذار و با ما "}
        greenTitle={"مسیر حرفه‌ای تازه‌ای"}
        lastTitle={"رو شروع کن."}
        description={
          "اگه برنامه‌نویسی بلدی و دوست داری دانشت رو به دیگران منتقل کنی، اینجا جاییه که می‌تونی هم آموزش بدی، هم تاثیرگذار باشی و هم درآمد داشته باشی. به جمع مدرسین ما بپیوند و بخشی از آینده‌ی برنامه‌نویسان تازه‌کار باش."
        }
        buttonText={"به جمع اساتید بپیوندید"}
        onClickFunction={() => {
          navigate("/");
        }}
      />
    </div>
  );
};

export default SecondBanner;
