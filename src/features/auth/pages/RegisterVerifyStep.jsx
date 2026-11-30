import { Form, Formik } from "formik";
import { useLocation, useNavigate } from "react-router";
import initialValues from "../initialValues/registerVerifyInitialValues";
import validationSchema from "../schemas/registerVerifySchema";
import AuthOtpInput from "../components/authForm/AuthOtpInput";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import AuthTimer from "../components/authForm/AuthTimer";
import usePostToServer from "../../../shared/hooks/api/usePostToServer";
import { toast } from "react-toastify";
import { useState } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const RegisterVerifyStep = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
      const response = await postToServer("/Sign/VerifyMessage", {
        gmail: gmail,
        verifyCode: values.registerVerifyCode,
      });
      toast.update(toastLoading, {
        render: response.data?.message,
        type: response.data?.success ? "success" : "error",
        isLoading: false,
        autoClose: 3000,
      });
      response.data?.success
        ? navigate("/register/details", { state: { gmail: gmail } })
        : null;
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
          رمز یکبار مصرف ارسال شده را وارد کنید
        </p>
        <div className="w-[calc(100%-50px)] mt-10">
          <AuthOtpInput name={"registerVerifyCode"} length={6} />
        </div>
        <div className="w-[calc(100%-50px)]">
          <PrimaryButton
            width={"100%"}
            height={"60px"}
            rounded={100}
            fontWidth={700}
            type={"submit"}
            disabled={sending}
            innerHtml={sending ? "در حال ارسال..." : "تایید رمز یکبار مصرف"}
            marginTop={"30px"}
          />
        </div>

        <AuthTimer gmail={gmail} />
      </Form>
    </Formik>
  );
};

export default RegisterVerifyStep;
