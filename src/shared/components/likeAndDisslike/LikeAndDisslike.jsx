import likeIcon from "./assets/like.png";
import dissLikeIcon from "./assets/dissLike.png";

const LikeAndDissLike = ({
  userIsDissLike,
  userIsLike,
  like,
  dissLike,
  deleteLike,
  dissLikeCount,
  likeCount,
}) => {
  return (
    <div className="w-fit h-fit flex items-center justify-center gap-2">
      <div
        className={`w-fit h-fit flex items-center justify-center gap-2 py-3 px-3.5 rounded-[100px] ${userIsDissLike ? "bg-[#008C78] hover:bg-[#007563]" : "bg-background1"}`}
        onClick={userIsDissLike ? deleteLike : dissLike}
      >
        <span
          className={`font-Estedad-VF font-regular text-[16px] ${userIsDissLike ? "text-text1" : "text-text-muted"}`}
        >
          {dissLikeCount}
        </span>
        <img
          src={userIsDissLike ? likeIcon : dissLikeIcon}
          className={`w-5.5 h-5 ${userIsDissLike ? "scale-y-[-1]" : ""}`}
        />
      </div>
      <div
        className={`w-fit h-fit flex items-center justify-center gap-2 py-3 px-3.5 rounded-[100px] ${userIsLike ? "bg-[#008C78] hover:bg-[#007563]" : "bg-background1"}`}
        onClick={userIsLike ? deleteLike : like}
      >
        <span
          className={`font-Estedad-VF font-regular text-[16px] ${userIsLike ? "text-text1" : "text-text-muted"}`}
        >
          {likeCount}
        </span>
        <img
          src={userIsLike ? likeIcon : dissLikeIcon}
          className={`w-5.5 h-5 ${userIsLike ? "" : "scale-y-[-1]"}`}
        />
      </div>
      <div></div>
    </div>
  );
};

export default LikeAndDissLike;
