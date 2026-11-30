import calenderIcon from "../../../../assets/calender.png";
import clockIcon from "../../../../assets/clock.png";
import peopleIcon from "../../../../assets/3people.png";
import MainDetailCardLable from "./components/MainDetailCardLable";
import MainPrice from "../../../../../../shared/components/mainPrice/MainPrice";
import usePostToApiWithToast from "../../../../../../shared/hooks/api/usePostToApiWithToast";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MainDetailCard = ({ courseData = undefined }) => {
  const dateAndTime = courseData?.startTime
    ? new Date(courseData?.startTime)
    : undefined;
  const endDateAndTime = courseData?.endTime ?  new Date(courseData?.endTime): undefined;
  const { postToApiWithToast } = usePostToApiWithToast();
  const date = dateAndTime
    ? dateAndTime.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "UTC",
        numberingSystem: "latn",
      })
    : undefined;

  const startTime = dateAndTime ? dateAndTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }): undefined ;
  const endTime = endDateAndTime ? endDateAndTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }): undefined;
  const buyTheCourse = async () => {
    postToApiWithToast("https://fe-api.hexorix.net/CourseReserve/ReserveAdd", {
      courseId: courseData?.courseId,
    });
  };
  return (
    <div className="w-full h-110.75 rounded-[25px] bg-surface shadow-[0_2px_5px_0_#00000026] flex justify-center items-center">
      <div className="w-[calc(100%-32px)] h-[calc(100%-32px)] flex flex-col">
        {courseData?.courseId ? (
          <h3 className="font-Estedad-VF font-bold text-[20px] text-text2">
            {courseData?.title}
          </h3>
        ) : (
          <div style={{ width: "300px", height: "fit-content" }}>
            <Skeleton
              count={1}
              width="100%"
              height={"40px"}
              borderRadius={"20px"}
            />
          </div>
        )}

        <div className="w-full h-fit border-t border-[#EAEAEA] mt-auto flex flex-col gap-1.5">
          <MainDetailCardLable
            title={"تاریخ شروع"}
            icon={calenderIcon}
            value={date ? date : undefined}
          />
          <MainDetailCardLable
            title={"ساعت شروع"}
            icon={clockIcon}
            value={startTime ? startTime : undefined}
          />
          <MainDetailCardLable
            title={"ساعت پایان"}
            icon={clockIcon}
            value={endTime ? endTime : undefined}
          />
          <MainDetailCardLable
            title={"ظرفیت دوره"}
            icon={peopleIcon}
            value={
              courseData?.capacity 
                ? courseData?.capacity + " " + "نفر"
                : undefined
            }
          />
        </div>
        <div className="w-full h-fit mt-4">
          <MainPrice cost={courseData?.cost ? courseData?.cost : undefined} bold={true} />
        </div>
        <button
          className="w-full h-16 rounded-[20px] bg-[#24D0B7] hover:bg-[#1FB9A2] mt-4"
          onClick={buyTheCourse}
        >
          <span className="text-text1 text-[18px] font-Estedad-VF font-regular">
            همین حالا رزرو کنید
          </span>
        </button>
      </div>
    </div>
  );
};

export default MainDetailCard;
