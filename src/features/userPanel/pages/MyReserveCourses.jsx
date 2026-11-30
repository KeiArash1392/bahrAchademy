import { Table } from "antd";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import moment from "moment-jalaali";
import eyeIcon from "../assets/main/eye.png";
import binIcon from "../assets/main/bin.png";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import useDeleteToApiWithToast from "../../../shared/hooks/api/useDeleteToApiWithToast.js";

const baseUrl = "https://fe-api.hexorix.net";

const MyReserveCourses = () => {
  const columns = [
    {
      title: "نام دوره",
      dataIndex: "courseName",
      key: "courseName",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (courseName, record) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <img src={record.image} className="w-7 h-7 rounded-full" />
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {courseName}
          </h3>
        </div>
      ),
    },
    {
      title: "دانشجو",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: () => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {"ناشناس"}
          </h3>
        </div>
      ),
    },
    {
      title: "وضعیت",
      dataIndex: "accept",
      key: "accept",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (accept) =>
        accept ? (
          <div className="flex items-center justify-center w-21 h-8 bg-[#EEFFFC] rounded-lg">
            <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
              رزور شده
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center w-28.25 h-8 bg-[#FFECEC] rounded-lg">
            <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
              در انتظار تایید
            </span>
          </div>
        ),
    },
    {
      title: "تاریخ رزرو",
      dataIndex: "insertDate",
      key: "insertDate",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (insertDate) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {moment(insertDate).format("jYYYY/jMM/jDD")}
          </h3>
        </div>
      ),
    },
    {
      title: "عملیات",
      key: "operation",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (_, record) => (
        <>
          <div className="flex items-center w-fit h-fit gap-4">
            <img
              className="w-5 h-4"
              src={eyeIcon}
              data-tooltip-id="actions-tooltip"
              data-tooltip-content={"مشاهده"}
              onClick={() => {
                viewCourse(record.courseId);
              }}
            />
            <img
              className="w-3.25 h-4"
              src={binIcon}
              data-tooltip-id="actions-tooltip"
              data-tooltip-content={"حذف"}
              onClick={() => {
                deleteReserveCourse(record.reserveId);
              }}
            />
          </div>
          <Tooltip id="actions-tooltip" />
        </>
      ),
    },
  ];
  const { deleteToApiWithToast } = useDeleteToApiWithToast();
  const [myReserveCourses, setMyReserveCourses] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);
  const navigate = useNavigate();
  const getMyReserveCoursesFromServer = async () => {
    const response = await getFromServer(`/SharePanel/GetMyCoursesReserve`);
    setMyReserveCourses(response?.data);
  };
  useEffect(() => {
    getMyReserveCoursesFromServer();
  }, []);
  const viewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };
  const deleteReserveCourse = async (reserveId) => {
    await deleteToApiWithToast("https://fe-api.hexorix.net/CourseReserve", {
      id: reserveId,
    });
    getMyReserveCoursesFromServer();
  };
  return (
    <div
      className={`${myReserveCourses?.length === 0 && "flex justify-center items-center"} w-full h-full bg-surface rounded-3xl overflow-hidden max-[512px]:w-[calc(100%-20px)] mx-auto`}
    >
      {myReserveCourses?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
      <div className="max-[800px]:hidden">
        {myReserveCourses?.length > 0 && (
          <Table
            className="[&_.ant-table]:!bg-surface [&_.ant-table-container]:!rounded-3xl [&_.ant-table-thead>tr>th]:!bg-surface [&_.ant-table-thead>tr>th]:!text-text2 [&_.ant-table-tbody>tr>td]:!bg-surface [&_.ant-table-tbody>tr>td]:!text-text2 [&_.ant-table-tbody>tr:hover>td]:!bg-surface"
            columns={columns}
            dataSource={myReserveCourses}
            rowKey="courseId"
            pagination={false}
          />
        )}
      </div>

      <div className="hidden max-[800px]:flex flex-wrap gap-4 p-4">
        {myReserveCourses?.map((course) => (
          <div className="w-full bg-surface border-border border rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 w-fit justify-center">
              <img src={course.image} className="w-10 h-10 rounded-full" />
              <h3 className="text-text2">{course.courseName}</h3>
            </div>

            <p className="text-text2">دانشجو: {"ناشناس"}</p>

            {course?.accept ? (
              <div className="flex items-center justify-center w-21 h-8 bg-[#EEFFFC] rounded-lg">
                <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
                  رزور شده
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center w-28.25 h-8 bg-[#FFECEC] rounded-lg">
                <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
                  در انتظار تایید
                </span>
              </div>
            )}
            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {moment(course?.insertDate).format("jYYYY/jMM/jDD")}
              </h3>
            </div>
            <div className="flex gap-4">
              <>
                <div className="flex items-center w-fit h-fit gap-4">
                  <img
                    className="w-5 h-4"
                    src={eyeIcon}
                    data-tooltip-id="actions-tooltip"
                    data-tooltip-content={"مشاهده"}
                    onClick={() => {
                      viewCourse(course?.courseId);
                    }}
                  />
                  <img
                    className="w-3.25 h-4"
                    src={binIcon}
                    data-tooltip-id="actions-tooltip"
                    data-tooltip-content={"حذف"}
                    onClick={() => {
                      deleteReserveCourse(course?.reserveId);
                    }}
                  />
                </div>
                <Tooltip id="actions-tooltip" />
              </>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReserveCourses;
