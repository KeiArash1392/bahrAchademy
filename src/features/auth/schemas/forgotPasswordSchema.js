import * as Yup from "yup";

const validationSchema = Yup.object({
    gmail: Yup.string().email("ایمیل وارد شده معتبر نیست!").required("ایمیل مورد نیاز است!")
})

export default validationSchema