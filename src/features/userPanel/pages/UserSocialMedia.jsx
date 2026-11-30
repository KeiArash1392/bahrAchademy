import { useOutletContext } from "react-router";
import usePutToApiWithToast from "../../../shared/hooks/api/usePutTopApiWithToast";
import { useState } from "react";
import { Form, Formik } from "formik";
import UserPanelTextBox from "../components/userPanelTextBox/UserPanelTextBox";
import userSocialMediaSchema from "../components/userDetail/components/userSocialMedia/userSocialMediaSchema/UserSocialMediaSchema";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer";

const UserSocialMedia = () => {
  const { userInfo, setUserInfo } = useOutletContext();
  const { putToApiWithToast } = usePutToApiWithToast();
  const [sending, setSending] = useState(false);
  const { getFromServer } = useGetFromServer("https://fe-api.hexorix.net");

  const initialValues = {
    email: userInfo?.gmail,
    telegram: userInfo?.telegramLink,
    linkedin: userInfo?.linkdinProfile,
  };
  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);

    const formData = new FormData();

    formData.append("LinkdinProfile", values.linkedin);
    formData.append("TelegramLink", values.telegram);
    formData.append("BirthDay", userInfo.birthDay);
    try {
      await putToApiWithToast(
        "https://fe-api.hexorix.net/SharePanel/UpdateProfileInfo",
        formData,
      );
    } finally {
      setSending(false);
    }

    const response = await getFromServer("/SharePanel/GetProfileInfo");
    setUserInfo(response.data);
  };
  return (
    <div className="w-full h-full flex flex-col items-center">
      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={initialValues}
        validationSchema={userSocialMediaSchema}
        className={"w-full"}
      >
        <Form className="w-[calc(100%-25px)]">
          <div className="w-full h-fit flex justify-between flex-wrap gap-y-9">
            <UserPanelTextBox
              fieldId={"email"}
              nameName={"email"}
              placeHolder={"example@gmail.com"}
              lable={"ایمیل"}
            />
            <UserPanelTextBox
              fieldId={"telegram"}
              nameName={"telegram"}
              placeHolder={"t.me/example"}
              lable={"تلگرام"}
            />
            <UserPanelTextBox
              fieldId={"linkedin"}
              nameName={"linkedin"}
              placeHolder={"linkedin"}
              lable={"لینکدین"}
            />
            <div className="w-fit">
              <PrimaryButton
                width={"138px"}
                height={"48px"}
                rounded={16}
                fontWidth={400}
                type={"submit"}
                disabled={sending}
                innerHtml={sending ? "در حال ارسال..." : "ویرایش اطلاعات"}
                marginTop={"28px"}
              />
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default UserSocialMedia;
