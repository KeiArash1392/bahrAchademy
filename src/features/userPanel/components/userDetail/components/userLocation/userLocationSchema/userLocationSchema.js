import * as Yup from "yup";

const userLocationSchema = Yup.object({
  location: Yup.string(),
  x: Yup.string(),
  y: Yup.string(),
});
export default userLocationSchema;
