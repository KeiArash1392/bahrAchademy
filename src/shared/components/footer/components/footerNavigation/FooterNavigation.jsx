import FooterNavigationCard from "./components/FooterNavigationCard";
import navigationData from "./data/footerNavigationData.js";

const FooterNavigation = () => {
  return (
    <div
      className={`flex justify-center gap-7.5 w-full flex-wrap ${localStorage.getItem("token") ? "mt-0" : "mt-8"} `}
    >
      <FooterNavigationCard
        data={navigationData[0]}
        title={"تخصص‌ها"}
      />
      <FooterNavigationCard
        data={navigationData[1]}
        title={"درباره ما"}
      />
      <FooterNavigationCard
        data={navigationData[2]}
        title={"حوزه‌های کاربردی"}
      />
      <FooterNavigationCard
        data={navigationData[3]}
        title={"آموزش و پشتیبانی"}
      />
    </div>
  );
};

export default FooterNavigation;
