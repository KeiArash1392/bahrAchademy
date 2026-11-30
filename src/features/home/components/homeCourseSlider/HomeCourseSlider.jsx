import { useEffect, useState } from "react";
import Slider from "../../../../shared/components/slider/Slider";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";
import MainCourseCard from "../../../../shared/components/mainCourseCard/MainCourseCard";

const baseUrl = "https://fe-api.hexorix.net";

const HomeCourseSlider = () => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [courses, setCourses] = useState(undefined);
  useEffect(() => {
    const fetchCourses = async () => {
      const response = await getFromServer("/Home/GetCoursesTop?Count=10");
      setCourses(response.data);
    };
    fetchCourses();
  }, []);

  return (
    <div className="flex items-center flex-col">
        <h3 className="font-Estedad-VF font-bold text-[32px] text-text3 mt-26 text-center">دوره‌های آموزشی برنامه‌نویسی</h3>
        <p className="font-Estedad-VF font-regular text-[24px] text-text6 mt-4 mb-12 text-center">دوره‌هایی برای همه: یاد بگیر، تمرین کن، پروژه بزن!</p>
      <Slider
        seeAllTitle={"مشاهده همه دوره ها"}
        seeAllLink={"/courses"}
        data={courses}
        idName={"courseId"}
        card={(item) => <MainCourseCard data={item} />}
      />
    </div>
  );
};

export default HomeCourseSlider;
