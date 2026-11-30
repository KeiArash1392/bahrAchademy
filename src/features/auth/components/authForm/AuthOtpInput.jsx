import OtpInput from "react-otp-input";
import { useField, ErrorMessage, useFormikContext } from "formik";
const AuthOtpInput = ({ name, length = 5 }) => {
  const [field, meta, helpers] = useField(name);
  const { submitForm } = useFormikContext();
  const hasError = meta.error;
  return (
    <div className="w-full">
      <OtpInput
        value={field.value}
        onChange={(newValue) => {
          helpers.setValue(newValue);

          setTimeout(submitForm, 10);
        }}
        numInputs={length}
        inputType="tel"
        shouldAutoFocus
        containerStyle={{
          direction: "ltr",
          justifyContent: "space-between",
          paddingBottom: "10px",
        }}
        renderInput={(props) => (
          <input
            {...props}
            style={{}}
            className={`${
              hasError ? "focus:border-borderError" : "border-success"
            } ${
              props.value ? "border-success" : "border-transparent"
            } selection:bg-transparent caret-transparent text-center w-15 h-15 max-mobile:w-11 max-mobile:h-11 max-[418px]:w-9 max-[418px]:h-9 rounded-[15px] border-2 outline-none bg-surface3 placeholder:font-Estedad-VF placeholder:font-regular placeholder:text-[16px] placeholder:text-text-muted text-text2 font-Estedad-VF font-bold text-[20px]`}
          />
        )}
      />
      <ErrorMessage
        className="text-textError font-Estedad-VF font-regular text-[14px]"
        name={name}
        component={"span"}
      />
    </div>
  );
};

export default AuthOtpInput;
