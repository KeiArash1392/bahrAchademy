import MainTeacherCard from "../../../../shared/components/mainTeacherCard/MainTeacherCard.jsx";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const TeacherList = ({ data  }) => {
  if (!Array.isArray(data)) return null;
  return (
    <div
      className={`gap-3 w-full flex flex-wrap justify-center items-center`}
      dir="ltr"
    >
      {data.map((card) =>
        card?.teacherId ? (
          <MainTeacherCard data={card} newWidth={true} key={card?.teacherId} />
        ) : (
          <div style={{ width: "315px", height: "fit-content" }}>
            <Skeleton
              count={1}
              width="100%"
              height={"346px"}
              borderRadius={"20px"}
            />
          </div>
        ),
      )}
    </div>
  );
};

export default TeacherList;
