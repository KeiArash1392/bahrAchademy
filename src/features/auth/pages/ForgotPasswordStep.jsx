import { Formik, Form } from "formik";
import initialValues from "../initialValues/forgotPasswordInitialValues";
import validationSchema from "../schemas/forgotPasswordSchema";
import AuthInput from "../components/authForm/AuthInput";
import mailIcon from "../assets/mailIcon.png";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import usePostToServer from "../../../shared/hooks/api/usePostToServer";
import { toast } from "react-toastify";
import { useState } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const ForgotPasswordStep = () => {
  const [sending, setSending] = useState(false);
  const { postToServer } = usePostToServer(baseUrl);

  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const response = await postToServer("/Sign/ForgetPassword", {
        email: values.gmail,
        baseUrl: `${window.location.origin}/reset-password/${values.gmail}`
      });
      toast.update(toastLoading, {
        render: response.data?.message,
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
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
          فراموشی رمز عبور
        </h3>
        <p className="font-regular text-text4 text-[16px] mt-3.5">
          ایمیل خود را برای تغییر رمز درخواست وارد کنید
        </p>
        <AuthInput
          fieldId={"gmail"}
          nameName={"gmail"}
          placeHolder={"ایمیل خود را وارد کنید"}
          icon={mailIcon}
        />
        <div className="w-[calc(100%-50px)]">
          <PrimaryButton
            width={"100%"}
            height={"60px"}
            rounded={100}
            fontWidth={700}
            type={"submit"}
            disabled={sending}
            innerHtml={sending ? "در حال ارسال..." : "ارسال درخواست"}
            marginTop={"30px"}
          />
        </div>
      </Form>
    </Formik>
  );
};

export default ForgotPasswordStep;
