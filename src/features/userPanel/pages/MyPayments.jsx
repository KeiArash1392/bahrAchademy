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
import useDeleteToApiWithToast from "../../../shared/hooks/api/useDeleteToApiWithToast.js";
import { toast } from "react-toastify";

const baseUrl = "https://fe-api.hexorix.net";

const MyPayments = () => {
  const columns = [
    {
      title: "گروه دوره",
      dataIndex: "groupName",
      key: "groupName",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (groupName) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF truncate">
            {groupName.length > 20 ? `${groupName.slice(0, 20)}...` : groupName}
          </h3>
        </div>
      ),
    },
    {
      title: "تاریخ پرداخت",
      dataIndex: "PeymentDate",
      key: "PeymentDate",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (PeymentDate) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {moment(PeymentDate).format("jYYYY/jMM/jDD")}
          </h3>
        </div>
      ),
    },
    {
      title: "تاریخ وارد شده",
      dataIndex: "instertDate",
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
      title: "وضعیت پرداخت",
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
      title: "قیمت (تومان)",
      dataIndex: "Paid",
      key: "Paid",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (Paid) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {Number(Paid).toLocaleString("en-US")}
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
              className="w-4.5 h-4"
              src={transactionIcon}
              data-tooltip-id="actions-tooltip"
              data-tooltip-content={"رسید"}
              onClick={() => {
                toast.warning("این بخش در نسخه های بعدی توسعه میابد!");
              }}
            />
          </div>
          <Tooltip id="actions-tooltip" />
        </>
      ),
    },
  ];
  const { deleteToApiWithToast } = useDeleteToApiWithToast();
  const [myPayments, setMyPayments] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);
  const navigate = useNavigate();
  const getMyPaymentsFromServer = async () => {
    const response = await getFromServer(`/CoursePayment/StudentUserPayList`);
    setMyPayments(response?.data);
  };
  useEffect(() => {
    getMyPaymentsFromServer();
  }, []);
  return (
    <div
      className={`${myPayments?.length === 0 && "flex justify-center items-center"} w-full h-full bg-surface rounded-3xl overflow-hidden overflow-x-scroll max-[512px]:w-[calc(100%-20px)] mx-auto`}
    >
      {myPayments?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
      <div className="max-[866px]:hidden">
        {myPayments?.length > 0 && (
          <Table
            className="[&_.ant-table]:!bg-surface [&_.ant-table-container]:!rounded-3xl [&_.ant-table-thead>tr>th]:!bg-surface [&_.ant-table-thead>tr>th]:!text-text2 [&_.ant-table-tbody>tr>td]:!bg-surface [&_.ant-table-tbody>tr>td]:!text-text2 [&_.ant-table-tbody>tr:hover>td]:!bg-surface"
            columns={columns}
            dataSource={myPayments}
            rowKey="courseId"
            pagination={false}
          />
        )}
      </div>

      <div className="hidden max-[866px]:flex flex-wrap gap-4 p-4">
        {myPayments?.map((payment) => (
          <div className="w-full bg-surface border-border border rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 w-fit justify-center">
              <h3 className="text-text2 line-clamp-1">{payment?.groupName}</h3>
            </div>
            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {"تاریخ پرداخت: " +
                  moment(payment?.PeymentDate).format("jYYYY/jMM/jDD")}
              </h3>
            </div>
            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {"تاریخ وارد شده: " +
                  moment(payment?.instertDate).format("jYYYY/jMM/jDD")}
              </h3>
            </div>
            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {"قیمت: " + Number(payment?.Paid).toLocaleString("en-US")}
              </h3>
            </div>

            {payment?.accept ? (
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
                    className="w-4.5 h-4"
                    src={transactionIcon}
                    data-tooltip-id="actions-tooltip"
                    data-tooltip-content={"رسید"}
                    onClick={() => {
                      toast.warning("این بخش در نسخه های بعدی توسعه میابد!");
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

export default MyPayments;
