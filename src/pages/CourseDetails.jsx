import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import { useParams } from "react-router";
import RelatedCoursesSlider from "../features/courseDetails/components/relatedCoursesSlider/RelatedCoursesSlider.jsx";
import CourseDetailData from "../features/courseDetails/components/courseDetailData/CourseDetailData.jsx";
import { useState } from "react";
import { useEffect } from "react";
import useGetFromServer from "../shared/hooks/api/useGetFromServer.js";

const baseUrl = "https://fe-api.hexorix.net";

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getCourseDataFromServer = async () => {
      setCourseData({});
      const response = await getFromServer(
        `/Home/GetCourseDetails?CourseId=${id}`,
      );
      setCourseData(response.data);
    };
    getCourseDataFromServer();
  }, [id]);
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: "دوره های آموزشی >", link: "/courses" },
    {
      name: courseData?.title ? courseData?.title : undefined,
      link: `/course/${id ? id : undefined}`,
    },
  ];
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle
        navigationData={data}
        title={courseData?.title ? courseData?.title : undefined}
      />
      <div className="mt-10 flex gap-10 flex-col w-full items-center">
        <div className="h-fit w-[calc(100%-90px)]">
          <CourseDetailData
            courseData={courseData}
            setCourseData={setCourseData}
          />
        </div>
        <RelatedCoursesSlider />
      </div>
    </div>
  );
};

export default CourseDetails;
