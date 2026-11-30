import halfStarIcon from "../assets/halfStar.png";
import fullStarIcon from "../assets/fullStar.png";
import emptyStarIcon from "../assets/emptyStar.png";

const Star5 = ({ rate = 0 }) => {
  const roundedRate = Math.round(Number(rate) * 2) / 2;
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starAmount = index + 1;
    let starIcon = emptyStarIcon;
    if (roundedRate >= starAmount) {
      starIcon = fullStarIcon;
    } else if (roundedRate === starAmount - 0.5) {
      starIcon = halfStarIcon;
    }
    return starIcon
  });
  return (
    <div className="w-fit h-fit flex items-center justify-center gap-5 flex-row-reverse max-[400px]:gap-1.5">
      {stars.map((item)=>(
        <img src={item} className="w-6 h-5.75" />
      ))}
    </div>
  );
};

export default Star5;
