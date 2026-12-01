import { Table } from "antd";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import moment from "moment-jalaali";
import eyeIcon from "../assets/main/eye.png";
import cardIcon from "../assets/main/card.png";
import transactionIcon from "../assets/main/transaction.png";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { toast } from "react-toastify";

const baseUrl = "https://fe-api.hexorix.net";

const MyCourses = () => {
  const columns = [
    {
      title: "نام دوره",
      dataIndex: "courseTitle",
      key: "courseTitle",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (courseTitle, record) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <img src={record.image} className="w-7 h-7 rounded-full shrink-0" />
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {courseTitle.length > 20
              ? `${courseTitle.slice(0, 20)}...`
              : courseTitle}
          </h3>
        </div>
      ),
    },
    {
      title: "استاد",
      dataIndex: "fullName",
      key: "fullName",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (teacher) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {teacher}
          </h3>
        </div>
      ),
    },
    {
      title: "وضعیت پرداخت",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (paymentStatus) =>
        paymentStatus === "پرداخت شده" ? (
          <div className="flex items-center justify-center w-26.75 h-8 bg-[#EEFFFC] rounded-lg">
            <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
              {paymentStatus}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center w-28.25 h-8 bg-[#FFECEC] rounded-lg">
            <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
              {paymentStatus}
            </span>
          </div>
        ),
    },
    {
      title: "قیمت (تومان)",
      dataIndex: "cost",
      key: "cost",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (cost) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {cost.toLocaleString("en-US")}
          </h3>
        </div>
      ),
    },
    {
      title: "آخرین بروزرسانی",
      dataIndex: "lastUpdate",
      key: "lastUpdate",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (lastUpdate) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {moment(lastUpdate).format("jYYYY/jMM/jDD")}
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
            {record.paymentStatus === "پرداخت نشده" ? (
              <img
                className="w-5.25 h-4"
                src={cardIcon}
                data-tooltip-id="actions-tooltip"
                data-tooltip-content={"پرداخت"}
                onClick={() => {
                  payCourse(record.reserveId);
                }}
              />
            ) : (
              <img
                className="w-4.5 h-4"
                src={transactionIcon}
                data-tooltip-id="actions-tooltip"
                data-tooltip-content={"رسید"}
                onClick={() => {
                  toast.warning("این بخش در نسخه های بعدی توسعه میابد!");
                }}
              />
            )}
          </div>
          <Tooltip id="actions-tooltip" />
        </>
      ),
    },
  ];
  const [myCourses, setMyCourses] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);
  const navigate = useNavigate();
  const getMyCoursesFromServer = async () => {
    const response = await getFromServer(`/SharePanel/GetMyCourses`);
    setMyCourses(response?.data?.listOfMyCourses);
  };
  useEffect(() => {
    getMyCoursesFromServer();
  }, []);
  const viewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };
  const payCourse = async (reserveId) => {
    const response = await axios.patch(
      `${baseUrl}/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
      {
        callbackUrl: `${window.location.origin}/paymentVerify?reserveId=${reserveId}`,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );
    window.location.href = response.data?.link;
  };

  return (
    <div
      className={`${myCourses?.length === 0 && "flex justify-center items-center"} h-full bg-surface rounded-3xl overflow-hidden max-[512px]:w-[calc(100%-20px)] mx-auto`}
    >
      {myCourses?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
      <div className="max-[800px]:hidden">
        {myCourses?.length > 0 && (
          <Table
            className="[&_.ant-table]:!bg-surface [&_.ant-table-container]:!rounded-3xl [&_.ant-table-thead>tr>th]:!bg-surface [&_.ant-table-thead>tr>th]:!text-text2 [&_.ant-table-tbody>tr>td]:!bg-surface [&_.ant-table-tbody>tr>td]:!text-text2 [&_.ant-table-tbody>tr:hover>td]:!bg-surface"
            columns={columns}
            dataSource={myCourses}
            rowKey="courseId"
            pagination={false}
          />
        )}
      </div>

      <div className="hidden max-[800px]:flex flex-wrap gap-4 p-4">
      {myCourses?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
        {myCourses?.map((course) => (
          <div className="w-full bg-surface border-border border rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 w-fit justify-center">
              <img src={course.image} className="w-10 h-10 rounded-full" />
              <h3 className="text-text2">{course.courseTitle}</h3>
            </div>

            <p className="text-text2">استاد: {course.fullName}</p>

            <p className="text-text2">
              قیمت: {course.cost?.toLocaleString("en-US")} تومان
            </p>

            <p className="text-text2">
              {course?.paymentStatus === "پرداخت شده" ? (
                <div className="flex items-center justify-center w-26.75 h-8 bg-[#EEFFFC] rounded-lg">
                  <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
                    {course?.paymentStatus}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-center w-28.25 h-8 bg-[#FFECEC] rounded-lg">
                  <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
                    {course?.paymentStatus}
                  </span>
                </div>
              )}
            </p>

            <div className="flex gap-4">
            <>
          <div className="flex items-center w-fit h-fit gap-4">
            <img
              className="w-5 h-4"
              src={eyeIcon}
              data-tooltip-id="actions-tooltip"
              data-tooltip-content={"مشاهده"}
              onClick={() => {
                viewCourse(course.courseId);
              }}
            />
            {course.paymentStatus === "پرداخت نشده" ? (
              <img
                className="w-5.25 h-4"
                src={cardIcon}
                data-tooltip-id="actions-tooltip"
                data-tooltip-content={"پرداخت"}
                onClick={() => {
                  payCourse(course.reserveId);
                }}
              />
            ) : (
              <img
                className="w-4.5 h-4"
                src={transactionIcon}
                data-tooltip-id="actions-tooltip"
                data-tooltip-content={"رسید"}
                onClick={() => {
                  toast.warning("این بخش در نسخه های بعدی توسعه میابد!");
                }}
              />
            )}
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

export default MyCourses;
