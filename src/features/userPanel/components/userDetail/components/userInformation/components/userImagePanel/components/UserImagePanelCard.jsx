

const UserImagePanelCard = ({image, isSelected, onClick}) => {
  return (
    <img src={image} className={`${isSelected && "border-4 border-[#008C78]"} w-22.25 h-22.25 rounded-2xl`} onClick={onClick}/>
  )
}

export default UserImagePanelCard