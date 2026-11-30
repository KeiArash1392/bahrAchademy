import topArrowIcon from "../assets/topArrow.png"

const FilterTitle = ({title, showLess}) => {
  return (
    <div className="w-full h-fit flex items-center justify-between">
        <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">{title}</h3>
        <img src={topArrowIcon} className={`${showLess ? "rotate-180": ""} w-3 h-1.75 dark:brightness-600`} />
    </div>
  )
}

export default FilterTitle