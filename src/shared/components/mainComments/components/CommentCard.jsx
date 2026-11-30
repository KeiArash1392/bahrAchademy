import likeIcon from "../assets/like.png";
import dissLikeIcon from "../assets/dissLike.png";
import likeSelectedIcon from "../assets/likeSelected.png";

const CommentCard = ({
  profileImage,
  title,
  time,
  describe,
  authorName,
  dissLikeCount,
  likeCount,
  userDissLike,
  userLike,
  id,
  like,
  dissLike,
  deleteLike,
  currentUserLikeId,
}) => {
  const dateAndTime = new Date(time);
  const date = dateAndTime.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <div className="w-full mt-10">
      <div className="flex gap-4 items-center w-fit h-fit">
        <img src={profileImage} className="w-13.75 h-13.75 rounded-full" />
        <div className="w-fit h-fit">
          <h3 className="font-Estedad-VF font-bold text-[16px] text-text2">
            {authorName}
          </h3>
          <span className="font-Estedad-VF font-regular text-[14px] text-text-muted">
            {date}
          </span>
        </div>
      </div>
      <div className="mt-2.5" dir="rtl">
        <h3 className="font-Estedad-VF font-regular text-[14px] text-text2">
          {title}
        </h3>
        <p className="font-Estedad-VF font-regular text-[14px] text-text-muted text-justify mt-1">
          {describe}
        </p>
      </div>
      <div className="flex items-center gap-5 mt-5">
        <div
          className="flex items-center gap-1"
          onClick={() => {
            userDissLike ? deleteLike(currentUserLikeId || id) : dissLike(id);
          }}
        >
          <div
            className={`${userDissLike && "bg-[#008C78] w-9 flex justify-center items-center h-9 rounded-full"}`}
          >
            <img
              src={userDissLike ? likeSelectedIcon : dissLikeIcon}
              className={`w-4.5 h-3.75 ${userDissLike ? "-scale-y-100" : "dark:brightness-600"}`}
            />
          </div>

          <span className="font-Estedad-VF font-regular text-[12px] text-text2">
            {dissLikeCount}
          </span>
        </div>
        <div
          className="flex items-center gap-1"
          onClick={() => {
            userLike ? deleteLike(currentUserLikeId || id) : like(id);
          }}
        >
          <div
            className={`${userLike && "bg-[#008C78] w-9 flex justify-center items-center h-9 rounded-full"}`}
          >
            <img
              src={userLike ? likeSelectedIcon : likeIcon}
              className={`w-4.5 h-3.75 ${userLike ? "" : "dark:brightness-600"}`}
            />
          </div>

          <span className="font-Estedad-VF font-regular text-[12px] text-text2">
            {likeCount}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommentCard;
