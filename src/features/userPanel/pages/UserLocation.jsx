import { useOutletContext } from "react-router";
import usePutToApiWithToast from "../../../shared/hooks/api/usePutTopApiWithToast";
import { useState } from "react";
import { Form, Formik } from "formik";
import userLocationSchema from "../components/userDetail/components/userLocation/userLocationSchema/userLocationSchema";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import UserPanelTextBox from "../components/userPanelTextBox/UserPanelTextBox";
import LocationPicker from "../components/userDetail/components/userLocation/components/locationPicker/LocationPicker";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer";

const UserLocation = () => {
  const { userInfo, setUserInfo } = useOutletContext();
  const { putToApiWithToast } = usePutToApiWithToast();
  const [sending, setSending] = useState(false);
  const { getFromServer } = useGetFromServer("https://fe-api.hexorix.net");

  const initialValues = {
    location: userInfo?.homeAdderess,
    y: userInfo?.latitude,
    x: userInfo?.longitude,
  };
  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);

    const formData = new FormData();

    formData.append("HomeAdderess", values.location);
    formData.append("Latitude", values.y);
    formData.append("Longitude", values.x);
    formData.append("BirthDay", userInfo?.birthDay);
    try {
      await putToApiWithToast(
        "https://fe-api.hexorix.net/SharePanel/UpdateProfileInfo",
        formData,
      );
    } finally {
      setSending(false);
    }

     const response =  await getFromServer(
        "/SharePanel/GetProfileInfo"
      );
      setUserInfo(response.data)
  };
  return (
    <div className="w-full h-full flex flex-col items-center">
      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={initialValues}
        validationSchema={userLocationSchema}
        className={"w-full"}
      >
        {({ setFieldValue }) => (
          <Form className="w-[calc(100%-25px)]">
            <div className="w-full h-fit flex justify-between flex-wrap gap-y-9">
              <UserPanelTextBox
                fieldId={"location"}
                nameName={"location"}
                placeHolder={
                  "آدرس محل سکونت خود را وارد کنید یا روی نقشه انتخاب کنید"
                }
                lable={"آدرس کامل"}
                full={true}
              />
              <UserPanelTextBox
                fieldId={"x"}
                nameName={"x"}
                placeHolder={"طول جغرافیایی را وارد کنید"}
                lable={"طول جغرافیایی"}
              />
              <UserPanelTextBox
                fieldId={"y"}
                nameName={"y"}
                placeHolder={"عرض جغرافیایی را وارد کنید"}
                lable={"عرض جغرافیایی"}
              />
              <div className="w-full h-67.5 mt-7 rounded-2xl overflow-hidden">
                <LocationPicker
                  onSelect={({ lat, lng, address }) => {
                    setFieldValue("x", lng);
                    setFieldValue("y", lat);
                    setFieldValue("location", address);
                  }}
                />
              </div>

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
        )}
      </Formik>
    </div>
  );
};

export default UserLocation;
