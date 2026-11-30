

const featureCard = ({ title, description, image }) => {
  return (
    <div className="w-80.5 max-[370px]:w-[95%] h-59 bg-surface rounded-2xl flex justify-center items-center flex-col gap-4 hover:shadow-[0_2px_5px_0_#00000040]">
        <img src={image} className="w-19.25 h-19.25"/>
        <h3 className="font-Estedad-VF font-bold text-[16px] text-text">{title}</h3>
        <p className="font-Estedad-VF font-regular text-[14px] text-text2 mx-5 text-center">{description}</p>
    </div>
  )
}

export default featureCard