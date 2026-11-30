import { useEffect, useState } from "react";
import CourseFilter from "../features/courses/components/courseFilter/CourseFilter";
import CoursesList from "../features/courses/components/coursesList/CoursesList";
import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import SortBar from "../shared/components/sortBar/SortBar";
import useGetFromServer from "../shared/hooks/api/useGetFromServer";
import PageNumberBar from "../shared/components/filter/components/PageNumberBar";

const baseUrl = "https://fe-api.hexorix.net";

const Courses = () => {
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: " دوره های آموزشی", link: "/courses" },
  ];
  const [normalSort, setNormalSort] = useState(true);
  const [courseCount, setCourseCount] = useState(12);
  const [newestSort, setNewestSort] = useState(null);
  const [searchText, setSearchText] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [courseLevelId, setCourseLevelId] = useState(null);
  const [teacherId, setTeacherId] = useState(null);
  const [techList, setTechList] = useState([]);
  const [startPrice, setStartPrice] = useState(0);
  const [endPrice, setEndPrice] = useState(10000000);

  const [pageNumber, setPageNumber] = useState(1);
  const [serverResponse, setServerResponse] = useState({});

  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getCoursesFromServer = async () => {
      const response = await getFromServer(
        `/Home/GetCoursesWithPagination?${
          courseCount ? `RowsOfPage=${courseCount}&` : ""
        }${
          newestSort ? `SortingCol=LastUpdate&SortType=DESC&` : ""
        }${searchText ? `Query=${searchText}&` : ""}${
          startPrice ? `CostDown=${startPrice}&` : ""
        }${endPrice ? `CostUp=${endPrice}&` : ""}TechCount=1&${
          techList.length ? `ListTech=${techList.join(",")}&` : ""
        }${courseLevelId ? `courseLevelId=${courseLevelId}&` : ""}${
          startDate ? `StartDate=${startDate}T20:30:00.000Z&` : ""
        }${endDate ? `EndDate=${endDate}T20:30:00.000Z&` : ""}${
          teacherId ? `TeacherId=${teacherId}&` : ""
        }${pageNumber ? `PageNumber=${pageNumber}` : ""}`,
      );
      setServerResponse(response.data);
    };
    getCoursesFromServer();
  }, [
    courseCount,
    newestSort,
    searchText,
    startPrice,
    endPrice,
    techList,
    courseLevelId,
    startDate,
    endDate,
    teacherId,
    pageNumber,
  ]);
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle
        navigationData={data}
        title={"دوره های آموزشی"}
        amount={serverResponse.totalCount ? serverResponse.totalCount : 0}
      />
      <div className="mt-10 flex gap-10 w-[calc(100%-90px)] max-[978px]:flex-col">
        <div className="min-w-71 h-fit max-[380px]:w-[calc(100vw-90px)] max-[380px]:min-w-0">
          <CourseFilter
            setSearchText={setSearchText}
            searchText={searchText}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            setCourseLevelId={setCourseLevelId}
            courseLevelId={courseLevelId}
            teacherId={teacherId}
            setTeacherId={setTeacherId}
            techList={techList}
            setTechList={setTechList}
            startPrice={startPrice}
            setStartPrice={setStartPrice}
            endPrice={endPrice}
            setEndPrice={setEndPrice}
          />
        </div>
        <div className="w-261 h-fit flex flex-col min-w-0 gap-6 max-[978px]:w-full items-center">
          <SortBar
            showSortNormal={normalSort}
            showSortOnChange={() => {
              setNormalSort(!normalSort);
            }}
            setCourseCount={setCourseCount}
            courseCount={courseCount}
            newestSort={newestSort}
            setNewestSort={setNewestSort}
          />
          <CoursesList
            data={
              serverResponse.courseFilterDtos
                ? serverResponse.courseFilterDtos
                : undefined
            }
            normalSort={normalSort}
          />
          {/* change it dynamic to when I have my api!!!!! */}
          <PageNumberBar
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            pageAmount={5}
          />
        </div>
      </div>
    </div>
  );
};

export default Courses;
