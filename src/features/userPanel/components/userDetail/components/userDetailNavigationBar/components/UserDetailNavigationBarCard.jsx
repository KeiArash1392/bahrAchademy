import { useLocation } from "react-router"


const UserDetailNavigationBarCard = ({onClick, to, title}) => {
  const location = useLocation()
  const selected = location.pathname == to;
  return (
    <div className={`flex items-center justify-center h-10 w-fit px-1.75 rounded-2xl border ${selected ? "border-[#008C78]" : "border-border2"}`} onClick={onClick}>
      <span className={`font-Estedad-VF font-regular text-[16px] max-[486px]:text-[14px] ${selected ? "text-[#008C78]" : "text-text-muted"}`}>{title}</span>
    </div>
  )
}

export default UserDetailNavigationBarCard