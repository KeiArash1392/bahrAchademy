import * as Yup from "yup";

const validationSchema = Yup.object({
  registerVerifyCode: Yup.string()
    .required("پر کردن فیلد ها الزامی است !")
    .matches(/^\d{6}$/, "پر کردن فیلد ها الزامی است !"),
});

export default validationSchema;
