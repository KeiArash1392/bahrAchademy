import { useOutletContext } from "react-router";
import UserImageIcon from "../components/userDetail/components/userInformation/components/userImageIcon/UserImageIcon";
import UserPanelTextBox from "../components/userPanelTextBox/UserPanelTextBox";
import { Form, Formik } from "formik";
import { useState } from "react";
import userInformationSchema from "../components/userDetail/components/userInformation/userInformationSchema/userInformationSchema";
import PrimaryButton from "../../../shared/components/PrimaryButton";
import usePutToApiWithToast from "../../../shared/hooks/api/usePutTopApiWithToast.js";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer.js";

const UserMainInformation = () => {
  const { userInfo, setUserInfo } = useOutletContext();
  const { putToApiWithToast } = usePutToApiWithToast();
  const { getFromServer } = useGetFromServer("https://fe-api.hexorix.net");

  const [sending, setSending] = useState(false);

  const initialValues = {
    name: userInfo?.fName || "",
    lastName: userInfo?.lName || "",
    meliCode: userInfo?.nationalCode || "",
    genderMale:
      userInfo?.gender === undefined || userInfo?.gender === null
        ? ""
        : userInfo.gender
          ? true
          : false,
    birthDate: userInfo?.birthDay ? userInfo.birthDay.split("T")[0] : "",
    phoneNumber: userInfo?.phoneNumber || "",
    describe: userInfo?.userAbout || "",
  };
  const handleSubmit = async (values) => {
    if (sending) return;
    setSending(true);

    const formData = new FormData();

    formData.append("FName", values.name);
    formData.append("LName", values.lastName);
    formData.append("UserAbout", values.describe);
    formData.append("NationalCode", values.meliCode);
    formData.append("Gender", values.genderMale);
    formData.append(
      "BirthDay",
      values.birthDate ? `${values.birthDate}T00:00:00.000Z` : "",
    );
    try {
      const response = await putToApiWithToast(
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
      <UserImageIcon userInfo={userInfo} setUserInfo={setUserInfo} />
      <Formik
        onSubmit={handleSubmit}
        enableReinitialize
        initialValues={initialValues}
        validationSchema={userInformationSchema}
        className={"w-full"}
      >
        <Form className="w-[calc(100%-25px)]">
          <div className="w-full h-fit flex justify-between flex-wrap mt-8 gap-y-9 gap-7 max-[1398px]:justify-center">
            <UserPanelTextBox
              fieldId={"name"}
              nameName={"name"}
              placeHolder={"نام خود را وارد کنید"}
              lable={"نام"}
            />
            <UserPanelTextBox
              fieldId={"lastName"}
              nameName={"lastName"}
              placeHolder={"نام خانوادگی خود را وارد کنید"}
              lable={"نام خانوادگی"}
            />
            <UserPanelTextBox
              fieldId={"meliCode"}
              nameName={"meliCode"}
              placeHolder={"کد ملی 10 رقمی را وارد کنید"}
              lable={"کد ملی"}
            />
            <UserPanelTextBox
              fieldId={"gender"}
              nameName={"genderMale"}
              placeHolder={"انتخاب کنید"}
              lable={"جنسیت"}
              options={[
                { value: true, label: "مرد" },
                { value: false, label: "زن" },
              ]}
            />
            <UserPanelTextBox
              fieldId={"birthDate"}
              nameName={"birthDate"}
              placeHolder={""}
              lable={"تاریخ تولد"}
              date={true}
            />
            <UserPanelTextBox
              fieldId={"phoneNumber"}
              nameName={"phoneNumber"}
              placeHolder={"شماره تلفن خود را وارد کنید"}
              lable={"شماره تلفن"}
            />

            <UserPanelTextBox
              fieldId={"describe"}
              nameName={"describe"}
              placeHolder={"توضیحات بیشتر راجب خود وارد کنید"}
              lable={"درباره من"}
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
                marginTop={"0px"}
              />
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default UserMainInformation;
