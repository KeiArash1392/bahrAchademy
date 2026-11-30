import { useState } from "react";
import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import useGetFromServer from "../shared/hooks/api/useGetFromServer";
import PageNumberBar from "../shared/components/filter/components/PageNumberBar";
import TeacherList from "../features/teachers/components/teacherList/TeacherList";
import { useEffect } from "react";
import TeacherSortBar from "../features/teachers/components/teacherSortBar/TeacherSortBar";

const baseUrl = "https://fe-api.hexorix.net";

const Teachers = () => {
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: " اساتید", link: "/courses" },
  ];

  const [teacherCount, setTeacherCount] = useState(12);
  const [searchText, setSearchText] = useState(null);

  const [pageNumber, setPageNumber] = useState(1);
  const [serverResponse, setServerResponse] = useState(Array.from({length:12}));

  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getCoursesFromServer = async () => {
      const response = await getFromServer(`/Home/GetTeachers`);
      setServerResponse(response.data);
      console.log(response.data);
    };
    getCoursesFromServer();
  }, []);
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle navigationData={data} title={"اساتید"} />
      <div className="mt-10 flex gap-10 w-[calc(100%-90px)] max-[978px]:flex-col">
        <div className="w-full h-fit flex flex-col min-w-0 gap-6 max-[978px]:w-full items-center">
          {/*  */}
          <TeacherSortBar
            teacherCount={teacherCount}
            setTeacherCount={setTeacherCount}
            searchText={searchText}
            setSearchText={setSearchText}
            placeHolder={"جستجو"}
          />
          <div className="mt-4">
            <TeacherList data={serverResponse} />
          </div>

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

export default Teachers;
