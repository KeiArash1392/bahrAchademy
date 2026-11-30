import { useState } from "react";
import DetailInformationLayout from "../../../../layouts/DetailInformationLayout";
import MainComments from "../../../../shared/components/mainComments/MainComments";
import { useParams } from "react-router";
import { useEffect } from "react";
import usePostToApiWithToast from "../../../../shared/hooks/api/usePostToApiWithToast";
import useDeleteFromServer from "../../../../shared/hooks/api/useDeleteFromServer";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";
import { toast } from "react-toastify";

const baseUrl = "https://fe-api.hexorix.net";

const NewsDetailInformation = ({ data }) => {
  const [isInformation, setIsInformation] = useState(true);
  const { id } = useParams();
  const [allComments, setAllComments] = useState([]);

  const { postToApiWithToast } = usePostToApiWithToast();
  const { deleteFromServer } = useDeleteFromServer(baseUrl);
  const { getFromServer } = useGetFromServer(baseUrl);


  const [title, setTitle] = useState("");
  const [describe, setDescribe] = useState("");
  const [sending, setSending] = useState(false);


  const getAllCommentsFromServer = async () => {
    const response = await getFromServer(`/News/GetNewsComments?NewsId=${id}`);
    setAllComments(response.data);
  };

  useEffect(() => {
    getAllCommentsFromServer();
  }, [id]);

  const like = async (commentId) => {
    await postToApiWithToast(
      `${baseUrl}/News/CommentLike/${commentId}?LikeType=true`,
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
        `/News/DeleteCommentLikeNews`,{deleteEntityId : commentId}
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
      try {
        await postToApiWithToast(
          `${baseUrl}/News/CreateNewsComment`,
          {
            "newsId": id,
            "userIpAddress": "",
            "title": title,
            "describe": describe,
            "userId": ""
          },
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
      firstTitle={"جزئیات خبر"}
      isInformation={isInformation}
      setIsInformation={setIsInformation}
    >
      {isInformation ? (
        <div>
          <div className="mt-5">
            <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">
              جزئیات
            </h3>
            <p className="mt-7 font-Estedad-VF font-regular text-[16px] text-justify text-text-muted leading-9">
              {data.describe}
            </p>
          </div>
        </div>
      ) : (
        // when you maded your own api fix this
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

export default NewsDetailInformation;
