import { useState } from "react";
import PrimaryButton from "../../../PrimaryButton";
import { useNavigate } from "react-router";

const FooterRegister = () => {
  const [gmail, setGmail] = useState("");
  const navigate = useNavigate();
  const handleSubmit = () => {
    navigate("/register", { state: { gmail } });
  };
  return (
    <div
      className={`${localStorage.getItem("token") ? "hidden" : "flex"} w-full h-55.5 justify-between max-[900px]:justify-center items-center bg-[#0000004D] rounded-tl-30 rounded-br-30`}
    >
      <div className="font-Estedad-VF font-bold text-4xl text-text1 mr-8 leading-16 max-[1176px]:text-3xl max-[1075px]:text-2xl max-[968px]:text-xl max-[900px]:hidden">
        از جدیدترین اخبار و دوره های برنامه ‌نویسی <br /> باخبر شوید
      </div>
      <div className="ml-8 max-[900px]:ml-0 w-fit h-fit flex flex-col gap-3.5 max-[900px]:items-center">
        <div className="w-fit h-fit flex flex-row relative">
          <input
            type="text"
            placeholder="ایمیل خود را وارد کنید"
            value={gmail}
            onChange={(e) => setGmail(e.target.value)}
            className="w-92 max-[425px]:w-[calc(100vw-90px)] max-[640px]:w-[calc(100vw-150px)] max-[900px]:w-[calc(100vw-300px)] h-11.5 bg-surface rounded-[50px] outline-none text-text2 border-2 border-borderSuccess placeholder:font-Estedad-VF placeholder:font-regular placeholder:text-[14px] placeholder:text-text-muted pr-4.5"
          />
          <div className="h-fit w-fit absolute left-0 top-0">
            <PrimaryButton
              width={"87px"}
              height={"46px"}
              rounded={50}
              fontWidth={400}
              type={"submit"}
              innerHtml={"ثبت نام"}
              marginTop={""}
              submitFunction={handleSubmit}
            />
          </div>
        </div>
        <p className="font-Estedad-VF font-regular text-[12px] text-[#C8C8C8] mt-2.5 text-center mx-4">
          عضویت در خبرنامه‌ی وب‌سایت برنامه‌نویسی برای اطلاع از مقالات، دوره‌ها
          و تخفیف‌ها.
        </p>
      </div>
    </div>
  );
};

export default FooterRegister;
