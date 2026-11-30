import { toast } from "react-toastify";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";
import useDeleteFromServer from "../../../../shared/hooks/api/useDeleteFromServer.js";
import usePostToApiWithToast from "../../../../shared/hooks/api/usePostToApiWithToast.js";
import { useParams } from "react-router";
import NewsAuthorCard from "../newsAuthorCard/NewsAuthorCard.jsx";
import ItemRateCard from "../../../../shared/components/itemRateCard/ItemRateCard.jsx";
import { NewestNewsList } from "../newestNewsList/NewestNewsList.jsx";
import CourseDetailTechCard from "../../../courseDetails/components/courseDetailData/components/courseDetailTechCard/CourseDetailTechCard.jsx";
import LikeAndDissLike from "../../../../shared/components/likeAndDisslike/LikeAndDisslike.jsx";
import eyeIcon from "../../assets/eye.png";
import NewsDetailInformation from "../newsDetailInformation/NewsDetailInformation.jsx";
import newsInitialValue from "../../../../assets/imageInitialValue.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const baseUrl = "https://fe-api.hexorix.net";

const NewsDetailData = ({ newsData, setNewsData }) => {
  const dateAndTime = newsData.updateDate
    ? new Date(newsData.updateDate)
    : undefined;

  const formatedDate = dateAndTime
    ? dateAndTime.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "UTC",
        numberingSystem: "latn",
      })
    : undefined;

  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };
  const { id } = useParams();

  const { deleteFromServer } = useDeleteFromServer(baseUrl);
  const { postToApiWithToast } = usePostToApiWithToast();
  const { getFromServer } = useGetFromServer(baseUrl);

  const getNewsDataFromServer = async () => {
    setNewsData({});
    const response = await getFromServer(`/News/${id}`);
    setNewsData(response.data?.detailsNewsDto);
  };

  const like = async () => {
    await postToApiWithToast(
      `https://fe-api.hexorix.net/News/NewsLike/${newsData.id}`,
    );
    getNewsDataFromServer();
  };

  const dissLike = async () => {
    await postToApiWithToast(
      `https://fe-api.hexorix.net/News/NewsDissLike/${newsData.id}`,
    );
    getNewsDataFromServer();
  };
  // ************************************************************
  const deleteLike = async () => {
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const formData = new FormData();
      formData.append(
        "CourseLikeId",
        newsData.userDissLikeId ? newsData.userDissLikeId : newsData.userLikeId,
      );
      console.log(
        newsData.userDissLikeId ? newsData.userDissLikeId : newsData.userLikeId,
      );
      const response = await deleteFromServer(
        `/Course/DeleteCourseLike`,
        formData,
      );
      getNewsDataFromServer();
      toast.update(toastLoading, {
        render: response.data?.message,
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error) {
      toast.update(toastLoading, {
        render: error.response?.data?.message,
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };
  //   *******************************************************
  return (
    <div className="w-full h-fit flex gap-12 max-[975px]:flex-col">
      <div className="min-w-106.25 h-fit flex items-center flex-col gap-10 max-[1165px]:min-w-80 max-[975px]:min-w-full max-[975px]:order-2">
        <NewsAuthorCard data={newsData ? newsData : undefined} />
        <ItemRateCard
          rate={newsData.newsRate?.avg ? newsData.newsRate?.avg : undefined}
          title={"رضایت کاربران از خبر"}
        />
        <NewestNewsList />
      </div>
      <div className="flex-1 min-w-0 max-[975px]:order-1">
        {newsData?.currentImageAddress ? (
          <img
            src={
              replaceBaseUrl(newsData.currentImageAddress) || newsInitialValue
            }
            onError={(e) => {
              e.currentTarget.onerror = false;
              e.currentTarget.src = newsInitialValue;
            }}
            className="w-full h-110.75 rounded-[25px]"
          />
        ) : (
          <div style={{ width: "100%", height: "fit-content" }}>
            <Skeleton
              count={1}
              width="100%"
              height={"443px"}
              borderRadius={"20px"}
            />
          </div>
        )}

        <div className="w-full h-fit flex justify-between items-center mt-4 max-[538px]:flex-col">
          <div className="w-fit h-fit flex items-center gap-4 max-[390px]:flex-col">
            <CourseDetailTechCard text={newsData.newsCatregoryName} />
            {formatedDate ? (
              <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
                {formatedDate}
              </span>
            ) : (
              <div
                style={{
                  width: "100px",
                  height: "fit-content",
                }}
              >
                <Skeleton
                  count={1}
                  width="100%"
                  height={"25px"}
                  borderRadius={"20px"}
                />
              </div>
            )}

            <div className="flex items-center gap-1">
              <img src={eyeIcon} className="w-4 h-3" />
              {newsData.currentView ? (
                <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
                  {newsData.currentView}
                </span>
              ) : (
                <div
                  style={{
                    width: "30px",
                    height: "fit-content",
                    marginRight:"10px"
                  }}
                >
                  <Skeleton
                    count={1}
                    width="100%"
                    height={"25px"}
                    borderRadius={"20px"}
                  />
                </div>
              )}
            </div>
          </div>

          <div className=" max-[538px]:mt-4.5">
            <LikeAndDissLike
              userIsDissLike={newsData.currentUserIsDissLike}
              userIsLike={newsData.currentUserIsLike}
              deleteLike={deleteLike}
              like={like}
              dissLike={dissLike}
              dissLikeCount={newsData.currentLikeCount}
              likeCount={newsData.currentDissLikeCount}
            />
          </div>
        </div>
        <div className="block">
          <NewsDetailInformation data={newsData} />
        </div>
      </div>
    </div>
  );
};

export default NewsDetailData;
