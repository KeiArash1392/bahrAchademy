import { Table } from "antd";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import moment from "moment-jalaali";
import eyeIcon from "../assets/main/eye.png";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import useDeleteToApiWithToast from "../../../shared/hooks/api/useDeleteToApiWithToast.js";

import binIcon from "../assets/main/bin.png";

const baseUrl = "https://fe-api.hexorix.net";

const MyCommentsInCourse = () => {
  const columns = [
    {
      title: "عنوان دوره",
      dataIndex: "courseTitle",
      key: "courseTitle",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (courseTitle) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF line-clamp-1">
            {courseTitle.length > 20
              ? `${courseTitle.slice(0, 20)}...`
              : courseTitle}
          </h3>
        </div>
      ),
    },
    {
      title: "عنوان دیدگاه",
      dataIndex: "title",
      key: "title",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (title) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {title.length > 20 ? `${title.slice(0, 20)}...` : title}
          </h3>
        </div>
      ),
    },
    {
      title: "متن دیدگاه",
      dataIndex: "describe",
      key: "describe",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (describe) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {describe.length > 20 ? `${describe.slice(0, 20)}...` : describe}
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
          <div className="flex items-center justify-center w-22 h-8 bg-[#EEFFFC] rounded-lg">
            <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
              تایید شده
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center w-[95px] h-8 bg-[#FFECEC] rounded-lg">
            <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
              تایید نشده
            </span>
          </div>
        ),
    },
    {
      title: "تاریخ",
      dataIndex: "insertDate",
      key: "instertDate",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (instertDate) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {moment(instertDate).format("jYYYY/jMM/jDD")}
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
                deleteReserveCourse(record.id);
              }}
            />
          </div>
          <Tooltip id="actions-tooltip" />
        </>
      ),
    },
  ];
  const { deleteToApiWithToast } = useDeleteToApiWithToast();
  const [myCourseComments, setMyCourseComments] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);
  const navigate = useNavigate();
  const getMyCourseCommentsFromServer = async () => {
    const response = await getFromServer(`/SharePanel/GetMyCoursesComments`);
    setMyCourseComments(response?.data?.myCommentsDtos);
  };
  useEffect(() => {
    getMyCourseCommentsFromServer();
  }, []);
  const viewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };
  const deleteReserveCourse = async (id) => {
    await deleteToApiWithToast(
      `https://fe-api.hexorix.net/Course/DeleteCourseComment?CourseCommandId=${id}`,
      {
        id: id,
      },
    );
    getMyCourseCommentsFromServer();
  };
  return (
    <div
      className={`${myCourseComments?.length === 0 && "flex justify-center items-center"} w-full h-full bg-surface rounded-3xl overflow-hidden overflow-x-scroll max-[512px]:w-[calc(100%-20px)] mx-auto`}
    >
      {myCourseComments?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
      <div className="max-[738px]:hidden">
        {myCourseComments?.length > 0 && (
          <Table
            className="[&_.ant-table]:!bg-surface [&_.ant-table-container]:!rounded-3xl [&_.ant-table-thead>tr>th]:!bg-surface [&_.ant-table-thead>tr>th]:!text-text2 [&_.ant-table-tbody>tr>td]:!bg-surface [&_.ant-table-tbody>tr>td]:!text-text2 [&_.ant-table-tbody>tr:hover>td]:!bg-surface"
            columns={columns}
            dataSource={myCourseComments}
            rowKey="courseId"
            pagination={false}
          />
        )}
      </div>

      <div className="hidden max-[738px]:flex flex-wrap gap-4 p-4">
        {myCourseComments?.map((course) => (
          <div className="w-full bg-surface border-border border rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 w-fit justify-center">
              <h3 className="text-text2 line-clamp-1">{course?.courseTitle}</h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF line-clamp-1">
                {"عنوان دیدیگاه: " +
                  (course?.title.length > 20
                    ? `${course?.title.slice(0, 20)}...`
                    : course?.title)}
              </h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF line-clamp-1">
                {"متن دیدگاه: " +
                  (course?.describe.length > 20
                    ? `${course?.describe.slice(0, 20)}...`
                    : course?.describe)}
              </h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {"تاریخ: " + moment(course?.insertDate).format("jYYYY/jMM/jDD")}
              </h3>
            </div>

            {course?.accept ? (
              <div className="flex items-center justify-center w-22 h-8 bg-[#EEFFFC] rounded-lg">
                <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
                  تایید شده
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center w-[95px] h-8 bg-[#FFECEC] rounded-lg">
                <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
                  تایید نشده
                </span>
              </div>
            )}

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
                      deleteReserveCourse(course?.id);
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

export default MyCommentsInCourse;
