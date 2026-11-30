import FeatureCard from "./components/FeatureCard";
import bagIcon from "../../assets/bag.png";
import bookIcon from "../../assets/book.png";
import profileAndTickIcon from "../../assets/profileAndTick.png";
import laptopAndFileIcon from "../../assets/laptopAndFile.png";
const FeatureList = () => {
  return (
    <div className="flex flex-col justify-center items-center h-fit w-full mt-25">
      <h3 className="font-Estedad-VF font-bold text-[32px] text-text3 text-center mx-3.5">
        با ما، در برنامه‌نویسی پیشتاز باشید.
      </h3>
      <p className="font-Estedad-VF font-regular text-[24px] text-text6 mt-4 text-center mx-3.5">
        از مبتدی تا حرفه‌ای، همراه شما در مسیر برنامه‌نویسی.
      </p>
      <div className="flex flex-wrap justify-center mt-9 gap-6 mx-3.5">
        <FeatureCard
          image={laptopAndFileIcon}
          title={"آموزش های مدرن"}
          description={
            "تمامی آموزش ها بروز هستند و مدرن ترین مطالب را در کنار ما یاد میگیرید."
          }
        />
        <FeatureCard
          image={bagIcon}
          title={"ساخت مسیر شغلی حرفه‌ای"}
          description={
            "هدف ما این است که افراد پس از آموزش،  آماده‌ی ورود به بازار کار شوند."
          }
        />
        <FeatureCard
          image={bookIcon}
          title={"ایجاد روحیه‌ی رشد و یادگیری مستمر"}
          description={
            "تکنولوژی همیشه در حال تغییر است.  ما باور داریم که یادگیری هیچ وقت متوقف  نمی‌شود."
          }
        />
        <FeatureCard
          image={profileAndTickIcon}
          title={"پرورش مهارت‌های حل مسئله"}
          description={
            "برنامه‌نویسی فقط نوشتن کد نیست؛  ما به دانشجویان خود تفکر منطقی،  تحلیل چالش‌ها "
          }
        />
      </div>
    </div>
  );
};

export default FeatureList;
