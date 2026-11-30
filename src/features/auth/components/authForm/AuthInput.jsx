import { ErrorMessage, Field, useField } from "formik";
import hiddenEyeImage from "../../assets/hiddenEye.png";
import showedEyeImage from "../../assets/showedEye.svg";
import { useState } from "react";
const AuthInput = ({
  fieldId,
  nameName,
  placeHolder,
  icon,
  itIsAPassword = false,
}) => {
  const [, meta] = useField(nameName);
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="w-[calc(100%-50px)] mt-10">
      <div className="relative pb-2.5">
        {icon && (
          <img
            src={icon}
            className="w-4.5 h-5.25 absolute top-[calc(50%-15.5px)] right-7.5"
          />
        )}
        {itIsAPassword && (
          <img
            src={showPassword ? showedEyeImage : hiddenEyeImage}
            className="w-4 h-3.25 absolute top-[calc(50%-11.5px)] left-7"
            onClick={() => {
              setShowPassword(!showPassword);
            }}
          />
        )}
        <Field
          id={fieldId}
          type={itIsAPassword ? (showPassword ? "text" : "password") : "text"}
          name={nameName}
          className={`border ${!meta.touched ? "border-[#1110]" : meta.error ? "border-borderError" : "border-success"} rounded-[50px] p-2 pr-16 outline-none w-full h-15 bg-surface3 placeholder:font-Estedad-VF placeholder:font-regular placeholder:text-[16px] placeholder:text-text-muted text-text2 font-Estedad-VF font-regular text-[19px]`}
          placeholder={`${placeHolder}`}
        />
      </div>

      <ErrorMessage
        className="text-textError font-Estedad-VF font-regular text-[14px]"
        name={nameName}
        component={"span"}
      />
    </div>
  );
};

export default AuthInput;
