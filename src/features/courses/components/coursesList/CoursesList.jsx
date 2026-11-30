import MainCourseCard from "../../../../shared/components/mainCourseCard/MainCourseCard.jsx";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CoursesList = ({ data = Array.from({ length: 12 }), normalSort }) => {
  return (
    <div
      className={`${normalSort ? "gap-3" : "gap-9"} w-full flex flex-wrap justify-center items-center`}
      dir="ltr"
    >
      {data.map((card) =>
        card?.courseId ? (
          <MainCourseCard
            data={card}
            normalSort={normalSort}
            key={card?.courseId}
          />
        ) : (
          <div style={{ width: "350px", height: "fit-content" }}>
            <Skeleton
              key={card?.courseId}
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

export default CoursesList;
