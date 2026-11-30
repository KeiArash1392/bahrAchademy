

const DetailInformationLayout = ({firstTitle,children,setIsInformation, isInformation}) => {
    
  return (
    <div className="mt-7 flex flex-col gap-4 w-full h-fit">
      <div className="flex w-fit h-fit gap-4 max-[360px]:flex-wrap max-[360px]:w-full max-[360px]:justify-center">
        <div
          className={`w-fit h-fit px-4 py-2.5 rounded-[50px] ${isInformation ? "bg-[#008C78]" : "transparent"} flex justify-center items-center`}
          onClick={()=>setIsInformation(!isInformation)}
        >
          <span
            className={`${isInformation ? "text-[#FFFFFF]" : "text-text2"} font-Estedad-VF font-regular text-[16px]`}
          >
            {firstTitle}
          </span>
        </div>
        <div
          className={`w-fit h-fit px-4 py-2.5 rounded-[50px] ${isInformation ? "transparent" : "bg-[#008C78]"} flex justify-center items-center`}
          onClick={()=>setIsInformation(!isInformation)}
        >
          <span
            className={`${isInformation ? "text-text2" : "text-[#FFFFFF]"} font-Estedad-VF font-regular text-[16px]`}
          >
            نظرات کاربران
          </span>
        </div>
      </div>
      <div>
            {children}
      </div>
    </div>
  )
}

export default DetailInformationLayout