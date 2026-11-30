import { Outlet } from "react-router"
import UserPanelFilterSearchBox from "./components/UserPanelFilterSearchBox"
import { useState } from "react"


const UserPanelFilterLayout = () => {
  const [searchValue,setSearchValue] = useState(undefined)
  return (
    <div className="w-full h-full flex flex-col gap-10">
      <div className="w-full h-fit flex justify-between items-center max-[550px]:w-[calc(100%-60px)] mx-auto">
        <UserPanelFilterSearchBox searchValue={searchValue} setSearchValue={setSearchValue} />
      </div>
      <div className="flex-1">
        <Outlet context={{searchValue, setSearchValue}} />
      </div>
        
    </div>
  )
}

export default UserPanelFilterLayout