import { useState } from "react";
import DetailInformationLayout from "../../../../layouts/DetailInformationLayout";
import CourseDetailInformationCard from "./components/CourseDetailInformationCard";
import peopleIcon from "../../assets/3people.png";
import clockIcon from "../../assets/clock.png";
import categoryIcon from "../../assets/category.png";
import refreshIcon from "../../assets/refresh.png";
import MainComments from "../../../../shared/components/mainComments/MainComments";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import usePostToApiWithToast from "../../../../shared/hooks/api/usePostToApiWithToast";
import useDeleteFromServer from "../../../../shared/hooks/api/useDeleteFromServer";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";
import { useEffect } from "react";

const baseUrl = "https://fe-api.hexorix.net";

const CourseDetailInformation = ({ data = undefined }) => {
  const [isInformation, setIsInformation] = useState(true);
  const { id } = useParams();
  const [allComments, setAllComments] = useState([]);

  const { postToApiWithToast } = usePostToApiWithToast();
  const { deleteFromServer } = useDeleteFromServer(baseUrl);
  const { getFromServer } = useGetFromServer(baseUrl);
  const [title, setTitle] = useState("");
  const [describe, setDescribe] = useState("");
  const [sending, setSending] = useState(false);

  const addCommentForm = new FormData();

  addCommentForm.append("CourseId", id);

  const getAllCommentsFromServer = async () => {
    const response = await getFromServer(`/Course/GetCourseCommnets/${id}`);
    setAllComments(response.data);
  };

  useEffect(() => {
    getAllCommentsFromServer();
  }, [id]);

  const like = async (commentId) => {
    await postToApiWithToast(
      `${baseUrl}/Course/AddCourseCommentLike?CourseCommandId=${commentId}`,
    );
    await getAllCommentsFromServer();
  };
  const dissLike = async (commentId) => {
    await postToApiWithToast(
      `${baseUrl}/Course/AddCourseCommentDissLike?CourseCommandId=${commentId}`,
    );
    await getAllCommentsFromServer();
  };
  const deleteLike = async (commentId) => {
    const toastLoading = toast.loading("در حال بارگذاری...");
    try {
      const response = await deleteFromServer(
        `/Course/DeleteCourseCommentLike?CourseCommandId=${commentId}`,
      );
      await getAllCommentsFromServer();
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
  const addComment = async () => {
    if ((title != "") & (describe != "")) {
      setSending(true);
      const formData = new FormData();

      formData.append("CourseId", id);
      formData.append("Title", title);
      formData.append("Describe", describe);
      try {
        await postToApiWithToast(
          `${baseUrl}/Course/AddCommentCourse`,
          formData,
        );
      } finally {
        setSending(false);
        setTitle("");
        setDescribe("");
      }
    } else {
      toast.error("لطفا تمام فیلد ها را پر کنید!");
    }
  };

  return (
    <DetailInformationLayout
      firstTitle={"مشخصات دوره"}
      isInformation={isInformation}
      setIsInformation={setIsInformation}
    >
      {isInformation ? (
        <div>
          <div className="mt-5">
            <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">
              جزئیات
            </h3>
            <div className="flex w-full justify-between gap-6 items-center flex-wrap mt-7 max-[1385px]:justify-center">
              <CourseDetailInformationCard
                title={"تعداد دانشجو"}
                value={data?.studentCount ? data?.studentCount + " نفر" : undefined}
                icon={peopleIcon}
              />
              <CourseDetailInformationCard
                title={"مدت زمان"}
                value={"90" + " دقیقه"}
                icon={clockIcon}
              />
              <CourseDetailInformationCard
                title={"سطح دوره"}
                value={data?.courseLevelName ? data?.courseLevelName : undefined}
                icon={categoryIcon}
              />
              <CourseDetailInformationCard
                title={"وضعیت دوره"}
                value={data?.courseStatusName ? data?.courseStatusName : undefined}
                icon={refreshIcon}
              />
            </div>
          </div>
          <div className="mt-10">
            <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">
              توضیحات
            </h3>
            <p className="mt-7 font-Estedad-VF font-regular text-[16px] text-justify text-text-muted leading-9">
              {data?.describe}
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full">
          <MainComments
            allComments={allComments}
            setAllComments={setAllComments}
            getAllCommentsFromServer={getAllCommentsFromServer}
            id={id}
            like={like}
            dissLike={dissLike}
            deleteLike={deleteLike}
            title={title}
            setTitle={setTitle}
            describe={describe}
            setDescribe={setDescribe}
            sending={sending}
            sendComment={addComment}
          />
        </div>
      )}
    </DetailInformationLayout>
  );
};

export default CourseDetailInformation;
