import { Table } from "antd";
import useGetFromServer from "../../../shared/hooks/api/useGetFromServer.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import moment from "moment-jalaali";
import eyeIcon from "../assets/main/eye.png";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import useDeleteToApiWithToast from "../../../shared/hooks/api/useDeleteToApiWithToast.js";
import { toast } from "react-toastify";
import binIcon from "../assets/main/bin.png";

const baseUrl = "https://fe-api.hexorix.net";

const MyCommentsInNews = () => {
  const columns = [
    {
      title: "عنوان خبر",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (courseTitle) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            نامعلوم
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
              نامعلوم
            </span>
          </div>
        ),
    },
    {
      title: "تاریخ",
      dataIndex: "inserDate",
      key: "inserDate",
      onHeaderCell: () => ({
        className: "!text-text2 !font-semibold !text-[16px] !font-Estedad-VF",
      }),
      render: (inserDate) => (
        <div className="flex items-center w-fit h-fit gap-4">
          <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
            {moment(inserDate).format("jYYYY/jMM/jDD")}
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
                viewNews(record.newsId);
              }}
            />
            <img
              className="w-3.25 h-4"
              src={binIcon}
              data-tooltip-id="actions-tooltip"
              data-tooltip-content={"حذف"}
              onClick={() => {
                deleteNewsComment(record.newsId);
              }}
            />
          </div>
          <Tooltip id="actions-tooltip" />
        </>
      ),
    },
  ];
  const [myNewsComments, setMyNewsComments] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);
  const navigate = useNavigate();
  const getMyNewsCommentsFromServer = async () => {
    const response = await getFromServer(`/SharePanel/GetMyNewsComments`);
    setMyNewsComments(response?.data?.myNewsCommetDtos);
  };
  useEffect(() => {
    getMyNewsCommentsFromServer();
  }, []);
  const viewNews = (newsId) => {
    navigate(`/news/${newsId}`);
  };
  const deleteNewsComment = async (id) => {
    toast.warning("این بخش در نسخه های بعدی توسعه میابد!");
  };
  return (
    <div
      className={`${myNewsComments?.length === 0 && "flex justify-center items-center"} w-full h-full bg-surface rounded-3xl overflow-hidden overflow-x-scroll max-[512px]:w-[calc(100%-20px)] mx-auto`}
    >
      {myNewsComments?.length === 0 && (
        <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
          موردی برای نمایش وجود ندارد
        </span>
      )}
      <div className="max-[762px]:hidden">
        {myNewsComments?.length > 0 && (
          <Table
            className="[&_.ant-table]:!bg-surface [&_.ant-table-container]:!rounded-3xl [&_.ant-table-thead>tr>th]:!bg-surface [&_.ant-table-thead>tr>th]:!text-text2 [&_.ant-table-tbody>tr>td]:!bg-surface [&_.ant-table-tbody>tr>td]:!text-text2 [&_.ant-table-tbody>tr:hover>td]:!bg-surface"
            columns={columns}
            dataSource={myNewsComments}
            rowKey="courseId"
            pagination={false}
          />
        )}
      </div>

      <div className="hidden max-[762px]:flex flex-wrap gap-4 p-4">
        {myNewsComments?.map((news) => (
          <div className="w-full bg-surface border-border border rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3 w-fit justify-center">
              <h3 className="text-text2 line-clamp-1">نامعلوم</h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF line-clamp-1">
                {"عنوان دیدیگاه: " +
                  (news?.title.length > 20
                    ? `${news?.title.slice(0, 20)}...`
                    : news?.title)}
              </h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF line-clamp-1">
                {"متن دیدگاه: " +
                  (news?.describe.length > 20
                    ? `${news?.describe.slice(0, 20)}...`
                    : news?.describe)}
              </h3>
            </div>

            <div className="flex items-center w-fit h-fit gap-4">
              <h3 className="text-text2 font-regular text-[16px] font-Estedad-VF">
                {"تاریخ: " + moment(news?.insertDate).format("jYYYY/jMM/jDD")}
              </h3>
            </div>

            {news?.accept ? (
              <div className="flex items-center justify-center w-22 h-8 bg-[#EEFFFC] rounded-lg">
                <span className="text-[#008C78] font-regular text-[16px] font-Estedad-VF">
                  تایید شده
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center w-[95px] h-8 bg-[#FFECEC] rounded-lg">
                <span className="text-[#E7000B] font-regular text-[16px] font-Estedad-VF">
                  نامعلوم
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
                      viewNews(news?.newsId);
                    }}
                  />
                  <img
                    className="w-3.25 h-4"
                    src={binIcon}
                    data-tooltip-id="actions-tooltip"
                    data-tooltip-content={"حذف"}
                    onClick={() => {
                      deleteNewsComment(news?.id);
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

export default MyCommentsInNews;
