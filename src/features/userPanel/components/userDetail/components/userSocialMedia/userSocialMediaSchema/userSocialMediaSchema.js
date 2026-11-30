import * as Yup from "yup";

const userSocialMediaSchema = Yup.object({
  email: Yup.string().email("ایمیل شما نامعتبر میباشد!"),
  telegram: Yup.string().matches(
    /^t\.me\/[a-zA-Z0-9_]+$/,
    "تلگرام شما نامعتبر میباشد!"
  ),
  linkedin: Yup.string(),
});
export default userSocialMediaSchema;
