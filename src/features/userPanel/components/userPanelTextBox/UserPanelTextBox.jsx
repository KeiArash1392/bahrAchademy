import { ErrorMessage, Field, useField } from "formik";
import hiddenEyeImage from "./assets/hiddenEye.png";
import showedEyeImage from "./assets/showedEye.svg";
import downArrowImage from "./assets/downArrow.png";
import { useState } from "react";

const UserPanelTextBox = ({
  fieldId,
  nameName,
  placeHolder,
  lable,
  itIsAPassword = false,
  options,
  date,
  full,
}) => {
  const [field, meta] = useField(nameName);
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`w-109.75 ${full && "w-full"} h-fit flex flex-col`}>
      <lable className={"text-[16px] text-text8 font-regular"}>{lable}</lable>
      <div className="relative mt-4">
        <Field
          id={fieldId}
          as={options ? "select" : "input"}
          type={
            itIsAPassword
              ? showPassword
                ? "text"
                : "password"
              : date
                ? "date"
                : "text"
          }
          name={nameName}
          placeholder={`${placeHolder}`}
          className={`border appearance-none relative ${
            !meta.touched
              ? "border-[#EAEAEA]"
              : meta.error
                ? "border-borderError"
                : "border-success"
          } ${date && "pl-2.5 pr-3 outline-none"} rounded-2xl h-12 w-full px-4 bg-surface outline-none placeholder:font-Estedad-VF placeholder:font-regular placeholder:text-[16px] placeholder:text-text-muted text-text2 font-Estedad-VF font-regular text-[19px]`}
        >
          {options && (
            <>
              <option value="" disabled hidden>
                {placeHolder}
              </option>
              {options.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                  className="text-text2"
                >
                  {item.label}
                </option>
              ))}
            </>
          )}
        </Field>
        {options && (
          <img
            src={downArrowImage}
            className="absolute top-[calc(50%-4.5px)] left-4 w-3.75 h-2.25"
          />
        )}
        {itIsAPassword && (
          <img
            src={showPassword ? showedEyeImage : hiddenEyeImage}
            className="w-4 h-3.25 absolute top-6 left-4 -translate-y-1/2"
            onClick={() => {
              setShowPassword(!showPassword);
            }}
          />
        )}

        <ErrorMessage
          className="text-textError font-Estedad-VF font-regular text-[14px]"
          name={nameName}
          component={"span"}
        />
      </div>
    </div>
  );
};

export default UserPanelTextBox;
