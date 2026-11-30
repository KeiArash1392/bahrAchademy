import { Formik, Form } from "formik";
import initialValues from "../initialValues/resetPasswordInitialValues";
import validationSchema from "../schemas/resetPasswordSchema";
import AuthInput from "../components/authForm/AuthInput";
import lockIcon from "../assets/lockIcon.png";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import usePostToServer from "../../../shared/hooks/api/usePostToServer";
import { toast } from "react-toastify";
import { useLocation, useNavigate, useParams } from "react-router";
import { useState } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const ResetPasswordStep = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sending, setSending] = useState(false);
  const { postToServer } = usePostToServer(baseUrl);
  const { resetValue, gmail } = useParams();

  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const response = await postToServer("/Sign/Reset", {
        gmail: gmail,
        newPassword: values.password,
        resetValue: resetValue,
      });
      toast.update(toastLoading, {
        render: response.data?.message || "رمز عبور با موفقیت تغییر یافت!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      // remember to change when the user panel in complete
      navigate("/login", { replace: true, state: null });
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
          رمز عبور جدید برای خود تعیین کنید
        </p>
        <AuthInput
          fieldId={"password"}
          nameName={"password"}
          placeHolder={"رمز عبور جدید"}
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
            innerHtml={sending ? "در حال ارسال..." : "ثبت رمز عبور جدید"}
            marginTop={"30px"}
          />
        </div>
      </Form>
    </Formik>
  );
};

export default ResetPasswordStep;
