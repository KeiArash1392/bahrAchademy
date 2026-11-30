import * as Yup from "yup";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string()
    .required("ایمیل یا شماره موبایل مورد لازم است!")
    .test(
      "email-or-phone",
      "ایمیل یا شماره موبایل وارد شده معتبر نیست!",
      (value) => {
        if (!value) return true;
        const isEmail = Yup.string().email().isValidSync(value);
        const isPhone = /^[0-9]{11}$/.test(value);
        return isEmail || isPhone;
      },
    ),
  password: Yup.string().required("رمز عبور مورد لازم است!"),
  rememberMe: Yup.boolean(),
});
export default validationSchema;