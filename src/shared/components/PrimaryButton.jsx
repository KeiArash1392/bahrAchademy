const PrimaryButton = ({
  width,
  height,
  rounded,
  fontWidth,
  innerHtml,
  type,
  submitFunction,
  marginTop,
  disabled,
}) => {
  return (
    <div style={{ marginTop: marginTop, width: width, height: height }}>
      <button
        className={`bg-primary hover:bg-[#006F60] w-full h-full`}
        type={disabled ? "" : type}
        onClick={submitFunction}
        style={{borderRadius: `${rounded}px`}}
      >
        <h1
          className={`text-text1 text-[16px]`}
          style={{ fontWeight: fontWidth }}
        >
          {innerHtml}
        </h1>
      </button>
    </div>
  );
};

export default PrimaryButton;
