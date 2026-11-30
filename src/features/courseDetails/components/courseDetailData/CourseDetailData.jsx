import ItemRateCard from "../../../../shared/components/itemRateCard/ItemRateCard.jsx";
import LikeAndDisslike from "../../../../shared/components/likeAndDisslike/LikeAndDisslike.jsx";
import CourseDetailTechCard from "./components/courseDetailTechCard/CourseDetailTechCard.jsx";
import MainDetailCard from "./components/mainDetailCard/MainDetailCard.jsx";
import { toast } from "react-toastify";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";
import useDeleteFromServer from "../../../../shared/hooks/api/useDeleteFromServer.js";
import usePostToApiWithToast from "../../../../shared/hooks/api/usePostToApiWithToast.js";
import CourseDetailTeacherCard from "./components/courseDetailTeacherCard/CourseDetailTeacherCard.jsx";
import CourseDetailInformation from "../../../../features/courseDetails/components/courseDetailInformation/CourseDetailInformation.jsx";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";


const baseUrl = "https://fe-api.hexorix.net";

const CourseDetailData = ({ courseData, setCourseData }) => {
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };

  const { deleteFromServer } = useDeleteFromServer(baseUrl);
  const { postToApiWithToast } = usePostToApiWithToast();

  const getCourseDataFromServer = async () => {
    setCourseData({});
    const response = await getFromServer(
      `/Home/GetCourseDetails?CourseId=${courseData.courseId}`,
    );
    setCourseData(response.data);
  };
  const { getFromServer } = useGetFromServer(baseUrl);

  const like = async () => {
    await postToApiWithToast(
      `https://fe-api.hexorix.net/Course/AddCourseLike?CourseId=${courseData.courseId}`,
    );
    getCourseDataFromServer();
  };

  const dissLike = async () => {
    await postToApiWithToast(
      `https://fe-api.hexorix.net/Course/AddCourseDissLike?CourseId=${courseData.courseId}`,
    );
    getCourseDataFromServer();
  };

  const deleteLike = async () => {
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const formData = new FormData();
      formData.append(
        "CourseLikeId",
        courseData.userDissLikeId
          ? courseData.userDissLikeId
          : courseData.userLikeId,
      );
      console.log(
        courseData.userDissLikeId
          ? courseData.userDissLikeId
          : courseData.userLikeId,
      );
      const response = await deleteFromServer(
        `/Course/DeleteCourseLike`,
        formData,
      );
      getCourseDataFromServer();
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

  return (
    <div className="w-full h-fit flex gap-12 max-[975px]:flex-col">
      <div className="min-w-106.25 h-fit flex items-center flex-col gap-10 max-[1165px]:min-w-80 max-[975px]:min-w-full max-[975px]:order-2">
        <MainDetailCard courseData={courseData} />
        <ItemRateCard
          rate={courseData?.currentRate ? courseData?.currentRate : undefined}
          title={"رضایت کاربران از دوره"}
        />
        <CourseDetailTeacherCard data={courseData ? courseData : undefined} />
        <div className="max-[975px]:block hidden">
          <CourseDetailInformation data={courseData} />
        </div>
      </div>
      <div className="flex-1 min-w-0 max-[975px]:order-1">
        {courseData?.imageAddress ? 
        <img
          src={replaceBaseUrl(courseData?.imageAddress)}
          className="w-full h-110.75 rounded-[25px]"
        />:
        <div style={{ width: "100%", height: "fit-content" }}>
            <Skeleton
              count={1}
              width="100%"
              height={"443px"}
              borderRadius={"20px"}
            />
          </div>
      }
        
        <div className="w-full h-fit flex justify-between items-center mt-4">
          <div className="flex items-center flex-1 ml-10 h-fit gap-2 overflow-x-auto scrollbar-none">
            {courseData?.courseTech?.map((item) => (
              <CourseDetailTechCard text={item.tech.techName} />
            ))}
          </div>

          <LikeAndDisslike
            data={courseData}
            deleteLike={deleteLike}
            like={like}
            dissLike={dissLike}
            userIsDissLike={courseData?.userIsDissLike}
            userIsLike={courseData?.userIsLiked}
            likeCount={courseData?.likeCount}
            dissLikeCount={courseData?.dissLikeCount}
          />
        </div>
        <div className="max-[975px]:hidden block">
          <CourseDetailInformation data={courseData ? courseData : undefined} />
        </div>
      </div>
    </div>
  );
};

export default CourseDetailData;
