import { Link, useOutletContext } from "react-router";
import DashboardTitle from "../components/dashboard/components/dashboardTitle/DashboardTitle";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import DashboardCourseAndNewsCard from "../components/dashboard/components/dashboardCourseAndNewsCard/DashboardCourseAndNewsCard";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer";
import { useEffect, useState } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const MainDashboard = () => {
  const { userInfo } = useOutletContext();
  const { getFromServer } = useGetFromServer(baseUrl);
  const [courses, setCourses] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    const getCourseFromServer = async () => {
      const response = await getFromServer(
        "/SharePanel/GetMyCoursesReserve",
      );
      setCourses(response.data);
    };
    const getNewsFromServer = async () => {
      const response = await getFromServer(
        "/News?PageNumber=1&RowsOfPage=4&SortingCol=InsertDate&SortType=DESC",
      );
      setNews(response.data.news);
    };
    getCourseFromServer();
    getNewsFromServer();
  }, []);
  return (
    <div className="w-full h-full">
      <div className="w-full flex gap-7 max-[1295px]:flex-col h-fit max-[512px]:w-[calc(100%-20px)] mx-auto">
        <div className="w-full bg-surface rounded-[20px] h-35.75">
          <DashboardTitle title={"دوره های من"} to={"/myCourses"} />
          <div className="font-Estedad-VF font-regular text-[48px] text-[#008C78] mt-2 mr-3">
            0
          </div>
        </div>
        <div className="w-full h-35.75 bg-surface rounded-[20px]">
          <DashboardTitle title={"دوره های پرداخت نشده"} to={"/unPaidCourses"} />
          <div className="font-Estedad-VF font-regular text-[48px] text-[#008C78] mt-2 mr-3">
            0
          </div>
        </div>
        <div className="w-full h-35.75 bg-surface rounded-[20px] flex max-[1295px]:justify-between">
          <DashboardTitle title={"پروفایل تکمیل شده"} to={"/"} />
          <div className="w-22 h-22 mt-auto mb-5 shrink-0 ml-2.5">
            <CircularProgressbar
              value={
                userInfo?.profileCompletionPercentage
                  ? userInfo?.profileCompletionPercentage
                  : 0
              }
              text={`${userInfo?.profileCompletionPercentage ? userInfo?.profileCompletionPercentage : 0}%`}
              styles={{
                path: {
                  stroke: "#008C78",
                  strokeWidth: 8,
                },
                trail: {
                  stroke: "#E5E5E5",
                  strokeWidth: 8,
                },
                text: {
                  fill: "#008C78",
                  fontSize: "16px",
                  fontWeight: "bold",
                },
              }}
            />
          </div>
        </div>
      </div>
      <div className="w-full flex gap-7 max-[1295px]:flex-col h-fit mt-9 max-[512px]:w-[calc(100%-20px)] mx-auto">
        <div className="w-full h-135.75 bg-surface rounded-[20px] flex flex-col max-[1295px]:justify-between max-[1295px]:pb-7">
          <DashboardTitle title={"دوره های رزرو شده"} to={"/paidCourses"} />
          <div className="w-full h-fit">
            {courses?.map((item) => (
              <DashboardCourseAndNewsCard
                title={item?.courseName}
                image={item?.image}
                status={item?.accept}
                date={item?.startDate}
                courseId={item?.courseId}
              />
            ))}
          </div>

          {courses.length > 0 ? (
            <div className="w-full h-fit flex justify-center">
              <Link
                className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-8"
                to={"/myReserveCourses"}
              >
                مشاهده همه
              </Link>
            </div>
          ) : (
            <div className="w-full h-fit flex justify-center">
              <span className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-8">
                هیج نتیجه ای برای نمایش وجود ندارد
              </span>
            </div>
          )}
        </div>
        <div className="w-full h-135.75 bg-surface rounded-[20px] flex max-[1295px]:justify-between flex-col max-[1295px]:pb-7">
          <DashboardTitle title={"جدید ترین اخبار"} to={"/"} />
          <div className="w-full h-fit flex flex-col items-center">
            {news.map((item) => (
              <DashboardCourseAndNewsCard
                title={item.title}
                image={item.currentImageAddress}
                date={item.updateDate}
                newsId={item.id}
              />
            ))}
          </div>
          {news.length > 0 ? (
            <div className="w-full h-fit flex justify-center">
              <Link
                className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-8"
                to={"/news"}
              >
                مشاهده همه
              </Link>
            </div>
          ) : (
            <div className="w-full h-fit flex justify-center">
              <span className="font-Estedad-VF font-regular text-[16px] text-text-muted mt-8">
                هیج نتیجه ای برای نمایش وجود ندارد
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainDashboard;
