import greenTickIcon from "../../../assets/greenTick.png"

const SecondFeatureCard = ({title,description}) => {
  return (
    <div className="flex gap-4 mt-9">
      <div className="shrink-0">
        <img src={greenTickIcon} className="w-6.25 h-6.25" />
      </div>
      <div className="">
        <h3 className="font-Estedad-VF font-bold text-[16px] text-text7">{title}</h3>
        <p className="font-Estedad-VF font-regular text-[14px] text-text-muted mt-4">{description}</p>
      </div>
    </div>
  )
}

export default SecondFeatureCard