import { useState } from "react";
import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import useGetFromServer from "../shared/hooks/api/useGetFromServer";
import PageNumberBar from "../shared/components/filter/components/PageNumberBar";
import TeacherDetailCourseList from "../features/teacherDetail/components/teacherDetailCourseList/TeacherDetailCourseList";
import { useEffect } from "react";
import { useParams } from "react-router";
import MainTeacherCard from "../shared/components/mainTeacherCard/MainTeacherCard";
import TeacherDetailSortBar from "../features/teacherDetail/components/teacherDetailSortBar/TeacherDetailSortBar";

const baseUrl = "https://fe-api.hexorix.net";

const TeacherDetail = () => {
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: " اساتید", link: "/courses" },
  ];
  const { id } = useParams();

  const [courseCount, setCourseCount] = useState(12);
  const [searchText, setSearchText] = useState(null);

  const [pageNumber, setPageNumber] = useState(1);
  const [serverResponse, setServerResponse] = useState(undefined);

  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getTeacherFromApi = async () => {
      const response = await getFromServer(
        `/Home/GetTeacherDetails?TeacherId=${id}`,
      );
      setServerResponse(response.data);
    };
    getTeacherFromApi();
  }, []);
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle navigationData={data} title={serverResponse?.fullName} />
      <div className="mt-10 flex gap-10 w-[calc(100%-90px)] max-[978px]:flex-col">
        <div className="min-w-71 h-fit max-[380px]:w-[calc(100vw-90px)] max-[380px]:min-w-0">
          <div
            className={`gap-3 w-full flex flex-wrap justify-center items-center`}
            dir="ltr"
          >
            <MainTeacherCard
              data={serverResponse ? serverResponse : {}}
              isLoading={serverResponse ? false : true}
              newWidth={true}
            />
          </div>
        </div>
        <div className="w-261 h-fit flex flex-col min-w-0 gap-6 max-[978px]:w-full items-center">
          <TeacherDetailSortBar
            teacherCount={courseCount}
            setTeacherCount={setCourseCount}
            searchText={searchText}
            setSearchText={setSearchText}
            placeHolder={"جستجو"}
          />
          <TeacherDetailCourseList
            data={serverResponse?.courses ? serverResponse?.courses : undefined}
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

export default TeacherDetail;
