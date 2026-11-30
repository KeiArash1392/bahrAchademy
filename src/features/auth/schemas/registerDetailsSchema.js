import * as Yup from "yup";

const validationSchema = Yup.object({
  phoneNumber: Yup.string()
    .required("شماره موبایل مورد نیاز است!")
    .test("phoneNumber", "شماره موبایل وارد شده معتبر نیست!", (value) => {
      if (!value) return true;
      const isPhone = /^[0-9]{11}$/.test(value);
      return isPhone;
    }),
  password: Yup.string()
    .required("رمز عبور مورد نیاز است!")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد!")
    .matches(/[A-Za-z]/, "رمز عبور باید حداقل یک حرف انگلیسی داشته باشد!")
    .matches(/\d/, "رمز عبور باید حداقل یک عدد داشته باشد!"),
  passwordConfirm: Yup.string()
    .required("تکرار رمز عبور مورد نیاز است!")
    .oneOf([Yup.ref("password")], "رمزها یکسان نیستند!"),
});

export default validationSchema;
