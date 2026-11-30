import { useEffect, useState } from "react";
import useGetFromServer from "../../../../../shared/hooks/api/useGetFromServer";
import IntroLableCard from "./IntroLableCard";

const baseUrl = "https://fe-api.hexorix.net";
const IntroLable = () => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [serverResponse,setServerResponse] = useState({}) 

  useEffect(()=>{
    const getReportFromServer = async()=>{
      const response = await getFromServer("/Home/LandingReport")
    setServerResponse(response.data)
    }
    getReportFromServer();
  },[])
  return (
    <div className="bg-[#008C78] w-full h-36.25 flex items-center justify-center max-[1000px]:hidden">
      <IntroLableCard title={"اساتید برتر"} amount={`+${serverResponse.teacherCount || 0}`} />
      <IntroLableCard title={"دانشجو ها"} amount={`+${serverResponse.studentCount || 0}`} />
      <IntroLableCard title={"دوره های آموزشی"} amount={`+${serverResponse.courseCount || 0}`} />
      <IntroLableCard
        title={"اخبار و مقالات"}
        amount={"15+"}
        notLeftBorder={true}
      />
    </div>
  );
};

export default IntroLable;
