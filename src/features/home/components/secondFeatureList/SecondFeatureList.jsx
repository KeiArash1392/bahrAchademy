import secondFeatureImage from "../../assets/secondFeatureImage.png";
import SecondFeatureCard from "./components/SecondFeatureCard";

const SecondFeatureList = () => {
  return (
    <div className="flex justify-center items-center w-full h-fit mt-40">
      <div className="h-fit w-[calc(100%-140px)] flex justify-between items-center max-[1000px]:justify-center">
        <img src={secondFeatureImage} className="max-[1410px]:w-[clamp(300px,35vw,595px)] h-auto w-148.75 max-[1000px]:hidden" />
        <div className="flex flex-col w-fit">
          <h3 className="font-Estedad-VF font-bold text-[36px] text-text2 max-[1000px]:text-center">
            از اولین خط کد تا{" "}
            <span className="text-text3">ورود به بازار کار</span>، با تو هستیم
          </h3>
          <p className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-5 max-[1000px]:text-center">
            ما مسیر یادگیری برنامه‌نویسی را ساده، کاربردی و اثربخش می‌کنیم تا
            سریع‌تر وارد بازار کار شوید.
          </p>
          <SecondFeatureCard
            title={"یادگیری مهارت‌های کاربردی"}
            description={
              "با تمرکز بر پروژه‌های واقعی و نیاز بازار، مهارت‌هایی یاد می‌گیرید که واقعاً به کارتون میان."
            }
          />
          <SecondFeatureCard
            title={"مسیر یادگیری هدفمند"}
            description={
              "از مبتدی تا متخصص، آموزش‌ها با برنامه‌ریزی دقیق طراحی شدن تا وقتتون هدر نره و قدم‌به‌قدم پیش برید."
            }
          />
          <SecondFeatureCard
            title={"پشتیبانی و منتورینگ"}
            description={
              "در طول دوره‌ها تنها نیستید؛ اساتید و منتورها همراه شما هستن تا سوالاتتون رو جواب بدن و راهنمایی‌تون کنن."
            }
          />
          <SecondFeatureCard
            title={"آموزش تکنولوژی‌های به‌روز"}
            description={
              "از HTML و CSS تا React، Node.js، پایتون، و هوش مصنوعی — همیشه به‌روز یاد می‌گیرید."
            }
          />
        </div>
      </div>
    </div>
  );
};

export default SecondFeatureList;
