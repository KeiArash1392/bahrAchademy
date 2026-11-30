import { Link } from "react-router";
import newsInitialValue from "../../../../../../assets/imageInitialValue.png";

const DashboardCourseAndNewsCard = ({
  title,
  image,
  date,
  status,
  newsId,
  courseId,
}) => {
  const dateAndTime = new Date(date);
  const persianDate = dateAndTime.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
    numberingSystem: "latn",
  });
  return (
    <Link
      to={courseId ? `/course/${courseId}` : `/news/${newsId}`}
      className="w-[calc(100%)] h-fit flex justify-center"
    >
      <div className="border border-[#EAEAEA] rounded-[20px] w-[calc(100%-32px)] h-20 mt-5 flex justify-center items-center">
        <div className="w-[calc(100%-15px)] h-[calc(100%-15px)] flex items-center gap-5">
          <img
            src={image || newsInitialValue}
            onError={(e) => {
              e.currentTarget.onerror = false;
              e.currentTarget.src = newsInitialValue;
            }}
            className="w-16 h-16 rounded-xl shrink-0"
          />
          <div className="h-[calc(100%-10px)] w-full ml-7 flex flex-col justify-between">
            <h3 className="font-Estedad-VF font-semibold text-[16px] text-text2 line-clamp-1">
            {title}
            </h3>
            {courseId ? (
              <div className="flex items-center gap-2">
                <span className="max-[438px]:hidden">وضعیت :</span>
                <span
                  className={`font-Estedad-VF font-regular text-[16px] ${status ? "text-[#008C78]" : "text-[#E7000B]"}`}
                >
                  {status ? "رزرو شده" : "در انتظار تایید"}
                </span>
              </div>
            ) : (
              <span className="font-Estedad-VF font-regular text-[14px] text-text-muted">
                {persianDate}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DashboardCourseAndNewsCard;
