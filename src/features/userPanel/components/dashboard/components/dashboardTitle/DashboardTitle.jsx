import { useNavigate } from "react-router"
import topLeftArrowIcon from "../../assets/topLeftArrow.png"

const DashboardTitle = ({title, to}) => {
    const navigate = useNavigate()
    const handleClick = ()=>{
        navigate(to)
    }
  return (
    <div className="flex w-fit h-fit items-center gap-3 mt-5 mr-4">
        <h3 className="font-Estedad-VF font-regular text-[20px] text-text2 w-fit ">{title}</h3>
        <div className="flex justify-center items-center w-6 h-6 rounded-full border border-text2 shrink-0" onClick={handleClick}>
            <img src={topLeftArrowIcon} className="w-3 h-3 dark:brightness-600" />
        </div>
    </div>
  )
}

export default DashboardTitle