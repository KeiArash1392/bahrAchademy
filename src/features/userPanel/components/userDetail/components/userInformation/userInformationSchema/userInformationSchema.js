import * as Yup from "yup";

const userInformationSchema = Yup.object({
  name: Yup.string(),
  lastName: Yup.string(),
  meliCode: Yup.string()
    .length(10, "کد ملی باید دقیقا ۱۰ رقم باشد!")
    .matches(/^[0-9]+$/, "کد ملی باید فقط اعداد باشد!"),
  genderMale: Yup.bool(),
  birthDate: Yup.date(),
  phoneNumber: Yup.string().length(11, "شماره موبایل باید دقیقا ۱۱ رقم باشد!"),
  describe: Yup.string(),
});
export default userInformationSchema;
