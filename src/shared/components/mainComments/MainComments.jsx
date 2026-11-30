import AddComment from "./components/AddComment";
import CommentCard from "./components/CommentCard";

const MainComments = ({
  allComments = [],
  deleteLike,
  like,
  dissLike,
  title,
  setTitle,
  describe,
  setDescribe,
  sending,
  sendComment,
}) => {
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };

  return (
    <div className="max-[975px]:w-[calc(100vw-80px)] h-fit rounded-[25px] bg-surface flex justify-center items-center">
      <div className="w-[calc(100%-60px)] h-fit py-7">
        <div className="flex items-center gap-2">
          <h3 className="font-Estedad-VF font-bold text-[18px] text-text8">
            همه ی نظرات
          </h3>
          <div className="bg-background1 rounded-[50px] flex justify-center items-center w-5.5 h-5.5">
            <span className="font-Estedad-VF font-regular text-[16px] text-text2">
              {allComments.length}
            </span>
          </div>
        </div>

        <AddComment
          title={title}
          setTitle={setTitle}
          describe={describe}
          setDescribe={setDescribe}
          sending={sending}
          sendComment={sendComment}
        />
        {allComments.map((item) => (
          <CommentCard
            profileImage={replaceBaseUrl(item.pictureAddress)}
            title={item.title}
            time={item.insertDate || item.inserDate}
            describe={item.describe}
            authorName={item.author}
            dissLikeCount={item.disslikeCount}
            likeCount={item.likeCount}
            userDissLike={item.currentUserIsDissLike}
            userLike={item.currentUserIsLike}
            id={item.id}
            like={like}
            dissLike={dissLike}
            deleteLike={deleteLike}
            currentUserLikeId={item.currentUserLikeId}
          />
        ))}
      </div>
    </div>
  );
};

export default MainComments;
