import { useEffect, useState } from "react";
import useGetFromServer from "../../../../../../shared/hooks/api/useGetFromServer";
import { Link } from "react-router";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import teacherInitialValue from "../../../../../../assets/imageInitialValue.png"

const baseUrl = "https://fe-api.hexorix.net";

const CourseDetailTeacherCard = ({ data = undefined }) => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [teacherData, setTeacherData] = useState(undefined);

  useEffect(() => {
    if (!data?.teacherId) return;
    const getTeacherDataFromServer = async () => {
      const response = await getFromServer(
        `/Home/GetTeacherDetails?TeacherId=${data?.teacherId}`,
      );
      setTeacherData(response.data);
    };
    getTeacherDataFromServer();
  }, [data?.teacherId]);

  return (
    <div className="w-full h-90.75 bg-surface shadow-[0_2px_5px_0_#00000026] rounded-[25px] flex justify-center items-center">
      <div className="w-[calc(100%-40px)] h-[calc(100%-32px)] flex flex-col justify-between items-center">
        <div className="w-full h-fit flex flex-col items-center justify-center gap-2">
          {teacherData ? (
            <img
              src={teacherData?.pictureAddress || teacherInitialValue}
              onError={(e)=>{
                e.currentTarget.onerror=false;
                e.currentTarget.src=teacherInitialValue;
              }}
              className="w-42 h-42 rounded-full"
            />
          ) : (
            <div style={{ width: "168px", height: "fit-content" }}>
              <Skeleton
                count={1}
                width="100%"
                height={"168px"}
                borderRadius={"50%"}
              />
            </div>
          )}

          <h3 className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-1.5">
            مدرس دوره :
          </h3>
          {teacherData ? (
            <span className="font-Estedad-VF font-bold text-[18px] text-text2">
              {teacherData?.fullName}
            </span>
          ) : (
            <div style={{ width: "200px", height: "fit-content" }}>
              <Skeleton
                count={1}
                width="100%"
                height={"25px"}
                borderRadius={"20px"}
              />
            </div>
          )}
        </div>
        <Link
          className="w-full h-11.5 mt-auto rounded-[15px] bg-surface5 flex justify-center items-center hover:bg-[#333333]"
          to={
            !teacherData?.teacherId
              ? `/courses/`
              : `/teachers/${teacherData?.teacherId}`
          }
        >
          <span className="text-text1 font-Estedad-VF font-regular text-[16px]">
            مشاهده اطلاعات بیشتر
          </span>
        </Link>
      </div>
    </div>
  );
};

export default CourseDetailTeacherCard;
