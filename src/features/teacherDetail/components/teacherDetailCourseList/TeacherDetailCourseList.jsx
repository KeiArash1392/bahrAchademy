import MainCourseCard from "../../../../shared/components/mainCourseCard/MainCourseCard.jsx";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const TeacherDetailCourseList = ({ data = Array.from({length: 12}) }) => {
  return (
    <div
      className={`gap-3 w-full flex flex-wrap justify-center items-center`}
      dir="ltr"
    >
      {data?.map((card) =>
        card ? (
          <MainCourseCard data={card} />
        ) : (
          <div
            style={{
              width: "350px",
              height: "fit-content",
            }}
          >
            <Skeleton
              count={1}
              width="100%"
              height={"434px"}
              borderRadius={"20px"}
            />
          </div>
        ),
      )}
    </div>
  );
};

export default TeacherDetailCourseList;
