import UserImagePanelCard from "./components/UserImagePanelCard"
import plusIcon from "../../../../assets/plus.png"
import PrimaryButton from "../../../../../../../../shared/components/PrimaryButton.jsx"
import { useRef, useState } from "react"
import usePostToApiWithToast from "../../../../../../../../shared/hooks/api/usePostToApiWithToast.js"
import useGetUserProfile from "../../../../api/useGetUserProfile.js"

const UserImagePanel = ({isEditProfileOpen, setIsEditProfileOpen, userInfo,setUserInfo}) => {
  const {getUserProfile} = useGetUserProfile()
  const {postToApiWithToast} = usePostToApiWithToast()
  const inputRef = useRef(null);
  const [image,setImage] = useState(null)
  const handleSubmit = ()=>{
    setIsEditProfileOpen(false)
  }
  const selectProfile = async(profileId)=>{
    const formData = new FormData()
    formData.append("ImageId", profileId)
    await postToApiWithToast("https://fe-api.hexorix.net/SharePanel/SelectProfileImage",formData)
    const response = await getUserProfile();
   setUserInfo(response.data)
  }
  const handleImageChange = async(event)=>{
    const file = event.target.files[0]
    if (!file) return;
    setImage(file)
    const formData = new FormData()
    formData.append("formFile", file)
    await postToApiWithToast('https://fe-api.hexorix.net/SharePanel/AddProfileImage',formData)
    const response = await getUserProfile();
   setUserInfo(response.data)
  }
  return (
    <div className={`${isEditProfileOpen ? "w-screen h-screen z-40 bg-[#00000066] fixed top-0 left-0 flex justify-center items-center" : "hidden"}`}>
      <div className="h-125.75 bg-surface rounded-3xl w-[65%] flex justify-center items-center">
        <div className="w-[calc(93%)] h-[85%] flex flex-col items-center">
          <img src={userInfo?.currentPictureAddress} className="w-60 h-60 rounded-3xl" />
          <div className="flex gap-4 w-fit h-fit mt-8 flex-row-reverse">
            <input className="hidden" type="file" accept="image/*" ref={inputRef} onChange={handleImageChange} />
              <div className="w-22.25 h-22.25 rounded-2xl border-2 border-[#EAEAEA] flex justify-center items-center" onClick={() => inputRef.current.click()}>
                <img src={plusIcon} className="w-12.75 h-12.75" />
              </div>
              {userInfo?.userPicture?.map((item)=>(
                <UserImagePanelCard image={item.puctureAddress} onClick={()=>{selectProfile(item.id)}} isSelected={item?.puctureAddress === userInfo.currentPictureAddress} />
              ))}
          </div>
          <div className="w-full h-fit mt-6 flex justify-between items-center">
            <PrimaryButton width={"107px"} height={"48px"} rounded={16} fontWidth={400} innerHtml={"تایید عکس"} type={"button"} submitFunction={handleSubmit}/>
            <button className="w-20 h-12 rounded-2xl border border-border2" onClick={()=>{setIsEditProfileOpen(false)}}>
              <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">انصراف</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserImagePanel