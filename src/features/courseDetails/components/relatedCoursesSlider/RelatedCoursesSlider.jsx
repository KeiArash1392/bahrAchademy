import Slider from "../../../../shared/components/slider/Slider.jsx";
import MainCourseCard from "../../../../shared/components/mainCourseCard/MainCourseCard.jsx";
import { useEffect, useState } from "react";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";

const baseUrl = "https://fe-api.hexorix.net";

const RelatedCoursesSlider = () => {
  const [topCourses, setTopCourses] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getTopCoursesFromServer = async() => {
      const response = await getFromServer("/Home/GetCoursesTop?Count=10");
      setTopCourses(response.data)
    };
    getTopCoursesFromServer();
  }, []);
  return (
    <div className="w-full h-fit flex items-center flex-col mb-18">
      <Slider
        title={"دوره‌های مرتبط"}
        data={topCourses}
        idName={"courseId"}
        card={(item) => <MainCourseCard data={item} />}
      />
    </div>
  );
};

export default RelatedCoursesSlider;
