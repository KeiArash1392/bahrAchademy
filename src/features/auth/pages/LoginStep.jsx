import { Field, Form, Formik } from "formik";
import initialValues from "../initialValues/loginInitialValues";
import validationSchema from "../schemas/loginSchema";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useState } from "react";
import AuthInput from "../components/authForm/AuthInput";
import personIcon from "../assets/personIcon.png";
import lockIcon from "../assets/lockIcon.png";
import tickImage from "../assets/tick.png";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import AuthNavigateSlideBar from "../components/authForm/AuthNavigateSlideBar";
import usePostToServer from "../../../shared/hooks/api/usePostToServer";
import { toast } from "react-toastify";

const baseUrl = "https://fe-api.hexorix.net";
const LoginStep = () => {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const { postToServer } = usePostToServer(baseUrl);

  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const response = await postToServer("/Sign/Login", {
        phoneOrGmail: values.phoneOrGmail,
        password: values.password,
        rememberMe: values.rememberMe,
      });
      toast.update(toastLoading, {
        render: response.data?.message || "شما با موفقیت وارد شدید!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      localStorage.setItem("token", response.data?.token);


      navigate("/dashboard");

      
    } catch (error) {
      toast.update(toastLoading, {
        render: error.response?.data?.message,
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setSending(false);
    }
  };
  return (
    <Formik
      onSubmit={handleSubmit}
      initialValues={initialValues}
      validationSchema={validationSchema}
    >
      <Form className="flex justify-center items-center w-128.25 h-fit flex-col mt-10">
        <h3 className="font-bold font-Estedad-VF text-2xl text-text3">
          ورود به حساب کاربری
        </h3>
        <AuthInput
          fieldId={"phoneOrGmail"}
          nameName={"phoneOrGmail"}
          placeHolder={"ایمیل یا شماره تماس"}
          icon={personIcon}
        />
        <AuthInput
          fieldId={"password"}
          nameName={"password"}
          placeHolder={"رمز عبور"}
          icon={lockIcon}
          itIsAPassword={true}
        />

        <div className="flex justify-between w-[calc(100%-50px)] h-fit mt-4">
          <div className="w-fit h-fit flex gap-3">
            <Field
              id="rememberMe"
              type="checkbox"
              name={"rememberMe"}
              className="rounded-[10px] border border-border checked:border-none w-6.5 h-6.5 appearance-none checked:bg-[#008C78] bg-white"
              style={{
                backgroundImage: `url("${tickImage}")`,
                backgroundSize: "17px",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
            <h3 className="font-Estedad-VF font-regular text-[14px] text-text2">
              مرا به خاطر بسپار
            </h3>
          </div>
          <Link to={"/forgot-password"}>
            <h3 className="text-text-muted font-Estedad-VF font-regular text-[14px]">
              فراموشی رمز عبور
            </h3>
          </Link>
        </div>
        <div className="w-[calc(100%-50px)]">
          <PrimaryButton
            width={"100%"}
            height={"60px"}
            rounded={100}
            fontWidth={700}
            type={"submit"}
            disabled={sending}
            innerHtml={sending ? "در حال ارسال..." : "ارسال کد یکبار مصرف"}
            marginTop={"30px"}
          />
        </div>

        <AuthNavigateSlideBar
          to={"/register"}
          firstText={"حساب کاربری ندارید؟"}
          secondText={"ثبت نام"}
        />
      </Form>
    </Formik>
  );
};

export default LoginStep;
