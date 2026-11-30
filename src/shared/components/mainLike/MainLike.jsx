import heartIcon from "./assets/heart.png";
import redHeartIcon from "./assets/redHeart.png";
import { useState } from "react";
import usePostToApiWithToast from "../../hooks/api/usePostToApiWithToast";


const MainLike = ({ userIsLiked, dissLikeLink, likeLink }) => {
  const { postToApiWithToast, isError } = usePostToApiWithToast();
  const [isLiked, setIsLiked] = useState(userIsLiked ? userIsLiked : false);
  const likeProduct = (e) => {
    e.preventDefault();
    const like = async () => {
      await postToApiWithToast(likeLink);
      isError ? "" : setIsLiked(true);
    };

    const dissLike = async () => {
      await postToApiWithToast(dissLikeLink);
      isError ? "" : setIsLiked(false);
    };
    isLiked ? dissLike() : like();
  };
  return (
    <div
      className="absolute right-4 top-4 rounded-full bg-[#00000028] w-10 h-10 flex justify-center items-center z-20"
      onClick={likeProduct}
    >
      <img src={isLiked ? redHeartIcon : heartIcon} className="w-6 h-5" />
    </div>
  );
};

export default MainLike;
