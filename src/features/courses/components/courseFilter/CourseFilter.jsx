import { useEffect, useState } from "react";
import DateFilter from "../../../../shared/components/filter/components/DateFilter";
import FilterCheckBoxCard from "../../../../shared/components/filter/components/FilterCheckBoxCard";
import FilterSearchBox from "../../../../shared/components/filter/components/FilterSearchBox";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";
import FilterPriceCard from "../../../../shared/components/filter/components/FilterPriceCard.jsx";

const baseUrl = "https://fe-api.hexorix.net";

const CourseFilter = ({
  setSearchText,
  searchText,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  setCourseLevelId,
  courseLevelId,
  teacherId,
  setTeacherId,
  techList,
  setTechList,
  endPrice,
  setEndPrice,
  startPrice,
  setStartPrice,
}) => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [courseLevels, setCourseLevels] = useState(Array.from({length:3}));
  const [teachers, setTeachers] = useState(Array.from({length:3}));
  const [techs, setTechs] = useState(Array.from({length:3}));

  useEffect(() => {
    const getCourseLevels = async () => {
      const response = await getFromServer("/CourseLevel/GetAllCourseLevel");
      setCourseLevels(
        response.data.map((courseLevel) => ({
          id: courseLevel.id,
          name: courseLevel.levelName,
        })),
      );
    };
    const getTeachers = async () => {
      const response = await getFromServer("/Home/GetTeachers");
      setTeachers(
        response.data.map((teacher) => ({
          id: teacher.teacherId,
          name: teacher.fullName,
        })),
      );
    };
    const getTech = async () => {
      const response = await getFromServer("/Technology");
      setTechs(
        response.data.map((techs) => ({
          id: techs.id,
          name: techs.techName,
        })),
      );
    };
    getCourseLevels();
    getTeachers();
    getTech();
  }, []);

  return (
    <div className="flex flex-col gap-9">
      <FilterSearchBox setSearchText={setSearchText} searchText={searchText} />
      <DateFilter
        title={"تاریخ شروع برگزاری و پایان"}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
      />
      <FilterCheckBoxCard
        title={"سطح دوره"}
        radioName={"courseLevels"}
        setParameterId={setCourseLevelId}
        parameter={courseLevels}
        parameterId={courseLevelId}
      />
      <FilterCheckBoxCard
        title={"اساتید"}
        radioName={"teachers"}
        setParameterId={setTeacherId}
        parameter={teachers}
        parameterId={teacherId}
      />
      <FilterCheckBoxCard
        title={"تکنولوژی ها"}
        radioName={"techs"}
        setParameterId={setTechList}
        parameter={techs}
        parameterId={techList}
        notRadio={true}
      />
      <FilterPriceCard
        startPrice={startPrice}
        setStartPrice={setStartPrice}
        endPrice={endPrice}
        setEndPrice={setEndPrice}
        title={"رنج قیمت (تومان)"}
      />
    </div>
  );
};

export default CourseFilter;
