import { useOutletContext } from "react-router";
import UserPanelTextBox from "../components/userPanelTextBox/UserPanelTextBox";
import { Form, Formik } from "formik";
import { useState } from "react";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import * as Yup from "yup";
import usePostToApiWithToast from "../../../shared/hooks/api/usePostToApiWithToast.js";

const SecuritySettings = () => {
  const { userInfo, setUserInfo } = useOutletContext();
  const { postToApiWithToast } = usePostToApiWithToast();
  const [sending, setSending] = useState(false);

  const initialValues = {
    currentPassword: "",
    newPassword: "",
  };

  const validationSchema = Yup.object({
    currentPassword: Yup.string().required(
      "شما نمیتوانید این فیلد را خالی بگذارید!",
    ),
    newPassword: Yup.string()
      .required("شما نمیتوانید این فیلد را خالی بگذارید!")
      .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد!")
      .matches(/[A-Za-z]/, "رمز عبور باید حداقل یک حرف انگلیسی داشته باشد!")
      .matches(/\d/, "رمز عبور باید حداقل یک عدد داشته باشد!"),
  });
  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);

    try {
      await postToApiWithToast(
        "https://fe-api.hexorix.net/SharePanel/ChangePassword",
        {
          oldPassword: values.currentPassword,
          newPassword: values.newPassword,
        },
      );
    } finally {
      setSending(false);
    }
  };
  return (
    <Formik
      onSubmit={handleSubmit}
      enableReinitialize
      initialValues={initialValues}
      validationSchema={validationSchema}
      className={"w-full h-full"}
    >
      <Form>
        <div className="w-full h-fit flex justify-between flex-wrap gap-y-9 gap-7 max-[1398px]:justify-center max-[542px]:w-[calc(100%-40px)] max-[542px]:mx-auto">
          <UserPanelTextBox
            fieldId={"currentPassword"}
            nameName={"currentPassword"}
            placeHolder={"رمز عبوری که در حال حاضر استفاده می کنید"}
            lable={"رمز عبور فعلی"}
            itIsAPassword={true}
          />
          <UserPanelTextBox
            fieldId={"newPassword"}
            nameName={"newPassword"}
            placeHolder={"رمز عبور شامل ارقام و حروف"}
            lable={"رمز عبور جدید"}
            itIsAPassword={true}
          />
        </div>
        <div className="w-fit mt-8 max-[512px]:mr-5">
            <PrimaryButton
              width={"125px"}
              height={"48px"}
              rounded={16}
              fontWidth={400}
              type={"submit"}
              disabled={sending}
              innerHtml={sending ? "در حال ارسال..." : "تغییر رمز عبور"}
              marginTop={"0px"}
            />
          </div>
      </Form>
    </Formik>
  );
};

export default SecuritySettings;
