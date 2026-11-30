import Slider from "../../../../shared/components/slider/Slider";
import { useEffect, useState } from "react";
import MainTeacherCard from "../../../../shared/components/mainTeacherCard/MainTeacherCard";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";

const baseUrl = "https://fe-api.hexorix.net";
const HomeTeacherSlider = () => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [teachers, setTeachers] = useState(undefined);
  useEffect(() => {
    const fetchTeachers = async () => {
      const response = await getFromServer("/Home/GetTeachers");
      setTeachers(response.data);
    };
    fetchTeachers();
  }, []);
  return (
    <div className="flex items-center flex-col">
      <h3 className="font-Estedad-VF font-bold text-[32px] text-text3 mt-26 text-center mx-6">
        آشنایی با اساتید حرفه‌ای ما
      </h3>
      <p className="font-Estedad-VF font-regular text-[24px] text-text6 mt-4 mb-12 text-center mx-6">
        یادگیری از برترین مدرسین با تجربه و دانش به‌روز
      </p>
      <Slider
        seeAllTitle={"مشاهده همه استاد ها"}
        seeAllLink={"/teachers"}
        data={teachers}
        idName={"teacherId"}
        card={(item) => <MainTeacherCard data={item} />}
        height={"346px"}
      />
    </div>
  );
};

export default HomeTeacherSlider;
