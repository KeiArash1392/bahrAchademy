import FooterNavigation from "./components/footerNavigation/FooterNavigation";
import FooterRegister from "./components/footerRegister/FooterRegister";
import SocialMedia from "./components/socialMedia/SocialMedia"
const Footer = () => {
  return (
    <div className="w-full h-fit bg-[#008C78] rounded-t-[50px] flex justify-center">
      <div className="w-[calc(100%-48px)] my-12 flex items-center flex-col">
        <FooterRegister/>
        <FooterNavigation/>
        <div className="mt-15 flex-wrap gap-6 flex justify-between w-[calc(100%-40px)] h-fit items-center max-[683px]:justify-center">
          <h3 className="font-Estedad-VF font-bold text-[18px] text-text1">آکادمی بحر</h3>
          <p className="font-Estedad-VF font-regular text-[14px] text-text1">© ۲۰۲۵ تمام حقوق برای آکادمی بحر محفوظ است.</p>
          <SocialMedia darkLogo={false}/>
        </div>
        
      </div>
    </div>
  );
};

export default Footer;
