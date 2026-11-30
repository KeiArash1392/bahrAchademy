import { Formik, Form } from "formik";
import initialValues from "../initialValues/registerDetailsInitialValues";
import validationSchema from "../schemas/registerDetailsSchema";
import AuthInput from "../components/authForm/AuthInput";
import mailIcon from "../assets/mailIcon.png";
import lockIcon from "../assets/lockIcon.png";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import AuthNavigateSlideBar from "../components/authForm/AuthNavigateSlideBar";
import usePostToServer from "../../../shared/hooks/api/usePostToServer";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router";
import { useState } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const RegisterDetailsStep = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sending, setSending] = useState(false);
  const { postToServer } = usePostToServer(baseUrl);
  const gmail = location.state?.gmail;
  if (!gmail) {
    navigate("/register");
  }

  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const response = await postToServer("/Sign/Register", {
        "password": values.password,
        "gmail": gmail,
        "phoneNumber": values.phoneNumber,
      });
      toast.update(toastLoading, {
        render: response.data?.message || 'شما با موفقیت ثبت نام شدید!',
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      localStorage.setItem('token', response.data?.token)

      navigate('/dashboard', {replace:true, state:null})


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
          ایجاد حساب کاربری
        </h3>
        <p className="font-regular text-text4 text-[16px] mt-3.5">
          کامل کردن مشخصات
        </p>
        <AuthInput
          fieldId={"phoneNumber"}
          nameName={"phoneNumber"}
          placeHolder={"شماره موبایل خود را وارد کنید"}
          icon={mailIcon}
        />
        <AuthInput
          fieldId={"password"}
          nameName={"password"}
          placeHolder={"رمز عبور خود را وارد کنید"}
          icon={lockIcon}
          itIsAPassword={true}
        />
        <AuthInput
          fieldId={"passwordConfirm"}
          nameName={"passwordConfirm"}
          placeHolder={"تکرار رمز عبور"}
          icon={lockIcon}
          itIsAPassword={true}
        />
        <div className="w-[calc(100%-50px)]">
          <PrimaryButton
            width={"100%"}
            height={"60px"}
            rounded={100}
            fontWidth={700}
            type={"submit"}
            disabled={sending}
            innerHtml={sending ? "در حال ارسال..." : "ثبت نام"}
            marginTop={"30px"}
          />
        </div>
        <AuthNavigateSlideBar
          to={"/login"}
          firstText={"حساب کاربری دارید؟"}
          secondText={"وارد شوید"}
        />
      </Form>
    </Formik>
  );
};

export default RegisterDetailsStep;
